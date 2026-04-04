# cooknook/urls.py
from django.urls import path
from .views import RecipeList, RecipeDetail
from . import views

urlpatterns = [
    path("", views.index, name="index"),
    path("add/", views.add_new, name="add_new"),
    path("search/", views.search, name="search"),
    path("random/", views.random_recipe, name="random_recipe"),
    path("login", views.login_view, name="login"),
    path("logout", views.logout_view, name="logout"),
    path("register", views.register_view, name="register"),
    path("profile/<str:username>/", views.profile_view, name="profile"),
    path("recipe/<int:recipe_id>/", views.recipe_detail, name="recipe_detail"),
    path("api/follow/<str:username>/", views.toggle_follow, name="toggle_follow"),
    path("api/like/<int:recipe_id>/", views.toggle_like, name="toggle_like"),
    path("following/", views.following_view, name="following"),
    path("favorites/", views.favorites_view, name="favorites"),
    path("recipe/edit/<int:recipe_id>", views.edit_recipe, name="edit_recipe"),
    path("recipe/delete/<int:recipe_id>", views.delete_recipe, name="delete_recipe"),
    path("comment/delete/<int:comment_id>", views.delete_comment, name="delete_comment"),
    # API ROUTES
    # path("api/recipes/", views.get_recipes, name="get_recipes"),
    path('api/recipes/', RecipeList.as_view(), name='recipe-list'),
    path('api/recipes/<int:pk>/', RecipeDetail.as_view(), name='recipe-detail'),
    path('api/profile/<str:username>/', views.profile_api_view, name='api_profile'),
]
