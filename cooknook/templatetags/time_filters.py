from django import template
from django.utils import timezone
import math

register = template.Library()

@register.filter
def smart_time(value):
    if not value:
        return ""

    now = timezone.now()
    diff = now - value
    seconds = int(diff.total_seconds())

    # --- Less than 1 Hour ---
    if seconds < 3600:
        minutes = seconds // 60
        if minutes < 1:
            return "Just now"
        return f"{minutes} minute{'s' if minutes != 1 else ''} ago"

    # --- Less than 24 Hours ---
    if seconds < 86400:
        hours = seconds // 3600
        return f"{hours} hour{'s' if hours != 1 else ''} ago"

    # --- Less than 30 Days ---
    if seconds < 2592000:
        days = seconds // 86400
        return f"{days} day{'s' if days != 1 else ''} ago"

    # --- Less than 12 Months ---
    if seconds < 31536000:
        months = seconds // 2592000
        return f"{months} month{'s' if months != 1 else ''} ago"

    # --- 1 Year or more ---
    years = seconds // 31536000
    return f"{years} year{'s' if years != 1 else ''} ago"
