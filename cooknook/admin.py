# cooknook/admin.py
from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from django.contrib.auth import get_user_model
from .models import UserProfile, Restriction, Recipe, Like, Follower, Comment

# Register your models here.
User = get_user_model()


class UserProfileInline(admin.StackedInline):
    """
    Defines the layout for editing the UserProfile model on the User's admin page.
    """
    model = UserProfile
    can_delete = False
    verbose_name_plural = 'profile'

    # We set max_num=1 because UserProfile is a OneToOneField
    max_num = 1

    # Optional: Customize the field appearance (e.g., use filter_horizontal for ManyToMany)
    filter_horizontal = ('dietary_restrictions',)


class CustomUserAdmin(BaseUserAdmin):
    """
    Defines the custom User admin configuration.
    """
    # Add the UserProfileInline to the list of inlines
    inlines = (UserProfileInline,)


if admin.site.is_registered(User):
    admin.site.unregister(User)

admin.site.register(User, CustomUserAdmin)


@admin.register(Recipe)
class RecipeAdmin(admin.ModelAdmin):
    # This lists these columns in the main table view
    list_display = ('title', 'user', 'course_type', 'difficulty', 'created_on')

    # This adds a sidebar to filter by these categories
    list_filter = ('course_type', 'difficulty', 'restrictions')

    # This adds a search bar for titles and ingredients
    search_fields = ('title', 'ingredients')

    # This automatically fills the slug field as you type the title
    prepopulated_fields = {'slug': ('title',)}


@admin.register(Like)
class LikeAdmin(admin.ModelAdmin):
    list_display = ('user', 'recipe', 'created_on')
    list_filter = ['created_on']


@admin.register(Follower)
class FollowerAdmin(admin.ModelAdmin):
    list_display = ('follower', 'followed', 'created_on')
    list_filter = ['created_on']
    search_fields = ('follower__username', 'followed__username')


# Register other lookup models
admin.site.register(Restriction)
admin.site.register(Comment)
