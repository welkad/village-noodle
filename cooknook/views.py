# cooknook/views.py
from django.conf import settings
from django.contrib import messages
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required
from django.db import IntegrityError
from django.db.models import Q, F
from django.http import HttpResponseRedirect, HttpResponseForbidden, JsonResponse
from django.shortcuts import render, redirect, get_object_or_404
from django.urls import reverse
from django.views.decorators.http import require_POST
from .models import User, Follower, Recipe, Restriction, Like, Comment
from .forms import RecipeForm, CommentForm
import random, os

from django.core.paginator import Paginator
from rest_framework import generics, permissions
from rest_framework.response import Response
from rest_framework.decorators import api_view, permission_classes
from rest_framework_simplejwt.views import TokenObtainPairView
from .serializers import RecipeSerializer, MyTokenObtainPairSerializer, RegisterSerializer, UserProfileSerializer


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticatedOrReadOnly])
def profile_api_view(request, username):
    from django.db.models import Count
    
    user_data = User.objects.filter(username=username).annotate(
        recipes_count=Count('recipes', distinct=True),
        followers_count=Count('followers', distinct=True),
        following_count=Count('following', distinct=True)
    ).prefetch_related('recipes').first()

    if not user_data:
        return Response({"error": "Chef not found"}, status=404)

    serializer = UserProfileSerializer(user_data, context={'request': request})
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticatedOrReadOnly])
def recipe_detail_view(request, pk):
    recipe = get_object_or_404(Recipe, pk=pk)

    serializer = RecipeSerializer(recipe, context={'request': request})
    return Response(serializer.data)


class RecipeList(generics.ListCreateAPIView):
    queryset = Recipe.objects.all()
    serializer_class = RecipeSerializer
    # Allow GET for everyone but require login for POST
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]


class RecipeDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = Recipe.objects.all()
    serializer_class = RecipeSerializer
    # Allow GET for everyone but require logoin for PUT/PATCH/DELETE
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]


class MyTokenObtainPairView(TokenObtainPairView):
    serializer_class = MyTokenObtainPairSerializer


class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = [permissions.AllowAny]  # Anyone can sign up
    serializer_class = RegisterSerializer


# Recipes per page
PAGE_SIZE = 6


# MAIN PAGE
def index(request):
    # Fetch all recipes, newest first
    recipes = Recipe.objects.all().order_by('-created_on')
    paginator = Paginator(recipes, PAGE_SIZE)
    page_number = request.GET.get('page', 1)
    page_obj = paginator.get_page(page_number)

    # Build next page URL
    next_page_url = None
    if page_obj.has_next():
        query_params = request.GET.copy()
        query_params['page'] = page_obj.next_page_number()
        next_page_url = f"{request.path}?{query_params.urlencode()}"

    context = {
        "page_obj": page_obj,
        "next_page_url": next_page_url,
    }

    # HTMX / AJAX Logic
    if request.headers.get('HX-Request') or request.headers.get('x-requested-with') == 'XMLHttpRequest':
        # If fetching page 2, 3, etc. - > return only the items
        if int(page_number) > 1:
            return render(request, "cooknook/recipes/_recipe_items.html", context)
        # Otherwise, return the full wrapper
        return render(request, "cooknook/recipes/_recipe_list_wrapper.html", context)

    # Standard page load
    return render(request, "cooknook/index.html", context)


# USER PROFILE
def profile_view(request, username):
    # User whose profile is being viewed
    profile_owner = get_object_or_404(User, username=username)

    followers_count = profile_owner.followers.count()
    following_count = profile_owner.following.count()

    recipes = profile_owner.recipes.all().order_by('-created_on')
    recipes_count = recipes.count()

    # Check user status (e.g. anonymous/not logged in/own profile)
    is_own_profile = request.user.is_authenticated and (request.user == profile_owner)
    is_following = False

    if request.user.is_authenticated and not is_own_profile:
        is_following = Follower.objects.filter(
            follower=request.user,
            followed=profile_owner
        ).exists()

    paginator = Paginator(recipes, PAGE_SIZE)
    page_number = request.GET.get('page')
    page_obj = paginator.get_page(page_number)

    context = {
        'profile_owner': profile_owner,
        'followers_count': followers_count,
        'following_count': following_count,
        'recipes': recipes,
        'recipes_count': recipes_count,
        'is_own_profile': is_own_profile,
        'user_is_following': is_following,  # Match index.js var name
        'page_obj': page_obj,
    }

    if request.headers.get('x-requested-with') == 'XMLHttpRequest':
        return render(request, 'cooknook/recipes/_recipe_items.html', context)

    return render(request, 'cooknook/profile.html', context)  # Standard full-page load


# NEW RECIPE
@login_required
def add_new(request):
    if request.method == 'POST':
        form = RecipeForm(request.POST, request.FILES)

        if form.is_valid():
            recipe = form.save(commit=False)
            recipe.author = request.user
            recipe.save()

            selected_restriction = form.cleaned_data.get('restrictions')
            if selected_restriction:
                recipe.restrictions.set([selected_restriction])  # Manually handle single restriction
            else:
                recipe.restrictions.clear()  # Clear if 'None' was selected

            messages.success(request, "Recipe added successfully.")
            return redirect('add_new')  # Redirect navigation on submission
    else:
        form = RecipeForm()  # GET request: create a blank form

    return render(request, "cooknook/add_new.html", {
        'form': form
    })


# EDIT RECIPE
@login_required
def edit_recipe(request, recipe_id):
    recipe = get_object_or_404(Recipe, id=recipe_id)
    if recipe.author != request.user:
        return redirect('index')

    # Store the current image path, in case a new image is uploaded
    old_image_path = recipe.image.path if recipe.image else None

    if request.method == 'POST':
        form = RecipeForm(request.POST, request.FILES, instance=recipe)
        if form.is_valid():
            updated_recipe = form.save()

            # Single choice -> ManyToMany list
            restriction = form.cleaned_data.get('restrictions')
            if restriction:
                updated_recipe.restrictions.set([restriction])
            else:
                updated_recipe.restrictions.clear()

            # Delete previous image if new image uploaded
            if 'image' in request.FILES and old_image_path:
                # Don't delete the image if it's the same file
                if old_image_path != updated_recipe.image.path:
                    if os.path.isfile(old_image_path):
                        os.remove(old_image_path)

            return redirect('recipe_detail', recipe_id=recipe.id)
    else:
        current_restriction = recipe.restrictions.first()
        form = RecipeForm(instance=recipe, initial={'restrictions': current_restriction})

    return render(request, 'cooknook/add_new.html', {
        'form': form,
        'is_edit': True,
        'recipe': recipe
    })


# DELETE RECIPE
@login_required
@require_POST
def delete_recipe(request, recipe_id):
    recipe = get_object_or_404(Recipe, id=recipe_id)
    if recipe.author != request.user:
        return HttpResponseForbidden()

    if recipe.image:
        image_path = recipe.image.path
        # Check if image exists and delete it
        if os.path.isfile(image_path):
            os.remove(image_path)

    recipe.delete()
    messages.success(request, "Recipe deleted successfully.")
    return redirect('profile', username=request.user.username)


# VIEW RECIPE
def recipe_detail(request, recipe_id):
    recipe = get_object_or_404(Recipe, pk=recipe_id)
    comments = recipe.comments.filter(active=True)

    # Check if in "Edit Mode" via URL (?edit=123)
    edit_id = request.GET.get('edit')
    edit_comment = None
    if edit_id:
        edit_comment = get_object_or_404(Comment, id=edit_id, author=request.user)

    if request.method == 'POST' and request.user.is_authenticated:
        # Update edit_comment OR create a new comment
        form = CommentForm(request.POST, instance=edit_comment) if edit_comment else CommentForm(request.POST)
        if form.is_valid():
            comment = form.save(commit=False)  # Create object
            comment.recipe = recipe
            comment.author = request.user
            comment.save()  # Save new comment to DB
            return redirect('recipe_detail', recipe_id=recipe.id)
    else:
        # Load form with existing comment if editing
        form = CommentForm(instance=edit_comment) if edit_comment else CommentForm()

    return render(request, 'cooknook/recipes/recipe_detail.html', {
        'recipe': recipe,
        'comments': comments,
        'comment_form': form,
        'edit_comment': edit_comment,  # Determine form heading
    })


# DELETE COMMENT
@login_required
def delete_comment(request, comment_id):
    comment = get_object_or_404(Comment, id=comment_id, author=request.user)
    recipe_id = comment.recipe_id

    if request.method == "POST":
        comment.delete()

    return redirect('recipe_detail', recipe_id=recipe_id)


# SEARCH RECIPES
def search(request):
    # Obtain all parameters from the GET request
    query = request.GET.get('q')
    course = request.GET.get('course_type')
    difficulty = request.GET.get('difficulty')
    restriction_id = request.GET.get('restriction')
    max_time = request.GET.get('max_time')

    # Check if search criteria provided
    has_search_criteria = any([query, course, difficulty, restriction_id, max_time])

    if has_search_criteria:
        results = Recipe.objects.all()

        # Text Search (Title, Description, Ingredients)
        if query:
            results = results.filter(
                Q(title__icontains=query) |
                Q(description__icontains=query) |
                Q(ingredients__icontains=query)
            )

        # Choice field filters
        if course:
            results = results.filter(course_type=course)
        if difficulty:
            results = results.filter(difficulty=difficulty)

        # ManyToMany restrictions filter
        if restriction_id:
            results = results.filter(restrictions__id=restriction_id)

        # Numeric filter (prep time + cook time combined)
        if max_time and max_time.isdigit():
            # Filter based on sum of both fields
            results = results.annotate(
                total_time = F('prep_time_minutes') + F('cook_time_minutes')
            ).filter(total_time__lte=int(max_time))

        # Ensure results are unique and pass choices to template
        results = results.distinct().order_by('-id')
    else:
        results = Recipe.objects.none()  # Return empty queryset if no search

    paginator = Paginator(results, PAGE_SIZE)
    page_number = request.GET.get('page', 1)
    page_obj = paginator.get_page(page_number)

    if page_obj.has_next():
        query_params = request.GET.copy()
        query_params['page'] = page_obj.next_page_number()
        next_page_url = f"{request.path}?{query_params.urlencode()}"
    else:
        next_page_url = None

    context = {
        'page_obj': page_obj,
        'next_page_url': next_page_url,
        'has_search_criteria': has_search_criteria,
        'course_choices': Recipe.COURSE_CHOICES,
        'difficulty_choices': Recipe.DIFFICULTY_CHOICES,
        'all_restrictions': Restriction.objects.all(),
        'query_params': request.GET.urlencode(),  # Pass search params to Paginator
    }

    # Header Check Logic
    is_ajax = request.headers.get('x-requested-with') == 'XMLHttpRequest'
    is_htmx = request.headers.get('HX-Request')

    if is_ajax or is_htmx:
        # If we are specifically asking for page 2, 3, etc., ALWAYS return items
        if request.GET.get('page') and int(request.GET.get('page')) > 1:
            return render(request, "cooknook/recipes/_recipe_items.html", context)

        # Otherwise, it's a new search or Page 1 refresh, return the wrapper
        return render(request, "cooknook/recipes/_recipe_list_wrapper.html", context)

    # Standard load
    return render(request, "cooknook/search.html", context)


# RANDOM RECIPE
def random_recipe(request):
    exclude_id = request.GET.get('exclude')  # Avoid sending the same recipe ID twice in a row
    query = Recipe.objects.all()

    if exclude_id and exclude_id.isdigit():
        query = query.exclude(id=exclude_id)

    random_recipe_obj = query.order_by('?').first()

    random_list = [random_recipe_obj] if random_recipe_obj else []

    if not random_list and Recipe.objects.exists():
        random_list = [Recipe.objects.order_by('?').first()]

    context = {
        'page_obj': random_list,  # Partial expects 'page_obj'
    }

    if request.headers.get('HX-Request'):  # Only return inner content for HTMX
        return render(request, 'cooknook/recipes/_recipe_items.html', context)

    return render(request, "cooknook/random.html", context)


# TOGGLE FOLLOW
@login_required
@require_POST
def toggle_follow(request, username):
    user_to_toggle = get_object_or_404(User, username=username)
    current_user = request.user

    if current_user == user_to_toggle:
        return JsonResponse({'status': 'error', 'message': 'Cannot follow yourself.'}, status=400)

    try:
        # Check the database to see what the "action" should be
        follow_relation = Follower.objects.filter(follower=current_user, followed=user_to_toggle)

        if follow_relation.exists():
            follow_relation.delete()
            is_following = False
            status_text = 'unfollowed'
        else:
            Follower.objects.create(follower=current_user, followed=user_to_toggle)
            is_following = True
            status_text = 'followed'

        return JsonResponse({
            'status': status_text,
            'is_following': is_following, # JS expects this key
            'followers_count': user_to_toggle.followers.count(),
        })

    except IntegrityError:
        # Catch race conditions if a user clicks twice very fast
        return JsonResponse({'message': 'Database sync error.'}, status=400)


# TOGGLE LIKE
@login_required
@require_POST
def toggle_like(request, recipe_id):
    recipe = get_object_or_404(Recipe, id=recipe_id)

    if recipe.author == request.user:
        return JsonResponse({'status': 'error', 'message': 'Cannot like own recipe.'}, status=400)

    like, created = Like.objects.get_or_create(user=request.user, recipe=recipe)

    if not created:
        like.delete()
        is_liked = False
    else:
        is_liked = True

    return JsonResponse({
        "is_liked": is_liked,
        "like_count": recipe.likes.count()
    })


# FOLLOWING PAGE
@login_required
def following_view(request):
    # Fetch all IDs of users the current user is following
    followed_user_ids = Follower.objects.filter(
        follower=request.user
    ).values_list('followed_id', flat=True)

    # Fetch all recipes posted by those users
    recipes = Recipe.objects.filter(
        user_id__in=followed_user_ids
    ).order_by('created_on')

    paginator = Paginator(recipes, PAGE_SIZE)
    page_number = request.GET.get('page', 1)
    page_obj = paginator.get_page(page_number)

    next_page_url = None
    if page_obj.has_next():
        next_page_url = f"{request.path}?page={page_obj.next_page_number()}"

    context = {
        'page_obj': page_obj,
        'next_page_url': next_page_url,
    }

    # Handle infinite scroll
    if request.headers.get('x-requested-with') == 'XMLHttpRequest':
        return render(request, 'cooknook/recipes/_recipe_items.html', context)

    return render(request, 'cooknook/following.html', context)


# FAVORITES PAGE
@login_required
def favorites_view(request):
    # Get the user whose likes we are viewing
    profile_user = request.user

    # Filter recipes via the 'likes' relationship for the logged-in user
    recipes = Recipe.objects.filter(
        likes__user=profile_user
        ).order_by('-likes__created_on').distinct()

    # Paginatiion
    paginator = Paginator(recipes, PAGE_SIZE)
    page_number = request.GET.get('page', 1)
    page_obj = paginator.get_page(page_number)

    # Infinite scroll URL
    next_page_url = None
    if page_obj.has_next():
        next_page_url = f"{request.path}?page={page_obj.next_page_number()}"

    context = {
        'page_obj': page_obj,
        'next_page_url': next_page_url,
    }

    # 5. AJAX/HTMX Handoff
    if request.headers.get('x-requested-with') == 'XMLHttpRequest':
        return render(request, "cooknook/recipes/_recipe_items.html", context)

    return render(request, "cooknook/favorites.html", context)


# LOGIN
def login_view(request):
    if request.method == "POST":
        # Attempt sign-in
        username = request.POST["username"]
        password = request.POST["password"]
        user = authenticate(request, username=username, password=password)

        # Check if successful
        if user is not None:
            login(request, user)
            return HttpResponseRedirect(reverse("index"))
        else:
            return render(request, "cooknook/login.html", {
                "message": "Invalid username and/or password."
            })
    else:
        return render(request, 'cooknook/login.html')


# LOGOUT
def logout_view(request):
    logout(request)
    return HttpResponseRedirect(reverse("index"))


# REGISTER
def register_view(request):
    if request.method == "POST":
        username = request.POST["username"]
        email = request.POST["email"]

        # Check if password === confirmation
        password = request.POST["password"]
        confirmation = request.POST["confirmation"]
        if password != confirmation:
            return render(request, "cooknook/register.html", {
                "message": "Passwords must match."
            })

        # Try to create new user
        try:
            user = User.objects.create_user(username, email, password)
            user.save()
        except IntegrityError:
            return render(request, "cooknook/register.html", {
                "message": "Username already taken."
            })
        login(request, user)
        return HttpResponseRedirect(reverse("index"))
    else:
        return render(request, 'cooknook/register.html')

