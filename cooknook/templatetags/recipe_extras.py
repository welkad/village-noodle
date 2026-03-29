# cooknook/templatetags/recipe_extras.py
from django import template
from cooknook.models import Like

register = template.Library()

@register.filter(name='user_liked')
def user_liked(recipe, user):
    if user.is_anonymous:
        return False
    return Like.objects.filter(recipe=recipe, user=user).exists()
