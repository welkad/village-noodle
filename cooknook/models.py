# cooknook/models.py
from django.contrib.auth.models import AbstractUser
from django.utils.text import slugify
from django.utils import timezone
from django.db import models

# Create your models here.
class User(AbstractUser):
    # Inherits: username, email, password, first_name, last_name, is_active, etc.
    def __str__(self):
        return self.username


class TrackingModel(models.Model):
    created_on = models.DateTimeField(auto_now_add=True)
    updated_on = models.DateTimeField(null=True, blank=True)

    def save(self, *args, **kwargs):
        if self.pk:  # If the instance already has an ID, it's an update
            self.updated_on = timezone.now()
        super().save(*args, **kwargs)    # Call the "real" save() method

    class Meta:
        abstract = True
        ordering = ["-created_on"]


class Restriction(models.Model):
    # 'Gluten-Free', 'Vegan', 'Dairy-Free', etc.
    name = models.CharField(max_length=50, unique=True)
    description = models.TextField(blank=True)

    def __str__(self):
        return self.name

    class Meta:
        ordering = ['name']


class UserProfile(models.Model):
    # Links to the User (required for authenticated users)
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')

    # Allow user to select multiple restrictions
    dietary_restrictions = models.ManyToManyField(
        Restriction,
        blank=True,
        help_text="Select all dietary restrictions and preferences."
    )

    def __str__(self):
        return f"Profile for {self.user.username}"


class Recipe(TrackingModel):

    DIFFICULTY_CHOICES = [
        ('EASY', 'Easy'),
        ('MED', 'Medium'),
        ('HARD', 'Hard'),
    ]

    COURSE_CHOICES = [
        ('appetizer', 'Appetizers'),
        ('breakfast', 'Breakfast'),
        ('dessert', 'Desserts & Treats'),
        ('dinner', 'Dinner'),
        ('drink', 'Drinks & Beverages'),
        ('lunch', 'Lunch'),
        ('main', 'Main Course'),
        ('salad', 'Salads'),
        ('side', 'Sides'),
        ('snack', 'Snacks'),
        ('soup', 'Soups & Stews'),
    ]

    user = models.ForeignKey(
        User,    # The creator of the recipe - links to the profile owner
        on_delete=models.CASCADE,
        related_name="recipes"  # Used as profile_owner.recipes.all()
    )
    title = models.CharField(
        max_length=200,
        help_text="The name of the recipe."
    )
    description = models.CharField(
        max_length=500,
        blank=True,  # optional field
        help_text="A short description or summary of the recipe."
    )
    prep_time_minutes = models.PositiveIntegerField(
        help_text="Time required for preparation."
    )
    cook_time_minutes = models.PositiveIntegerField(
        help_text="Time required for cooking."
    )
    servings = models.PositiveIntegerField(
        default=1,
        help_text="Recipe serves how many."
    )
    difficulty = models.CharField(
        max_length=4,
        choices=DIFFICULTY_CHOICES,
        default='EASY',
        help_text="How complex is the recipe."
    )
    course_type = models.CharField(
        max_length=20,
        choices=COURSE_CHOICES,
        default='main',
        help_text="The course type for this recipe."
    )
    image = models.ImageField(
        upload_to='recipe_images/',
        blank=True,  # optional attribute
        null=True,
        help_text="What the prepared meal looks like."
    )
    ingredients = models.TextField(help_text="List each ingredient and quantity on a new line.")
    instructions = models.TextField()

    slug = models.SlugField(max_length=250, unique=True, blank=True)

    restrictions = models.ManyToManyField(
        Restriction,
        blank=True,
        help_text="Tag recipe with any restrictions."
    )

    class Meta(TrackingModel.Meta):
        pass

    def __str__(self):
        return  self.title

    def save(self, *args, **kwargs):
        if not self.slug:
            # Auto-generate a unique slug from the  title
            base_slug = slugify(self.title)
            slug = base_slug
            counter = 1
            while Recipe.objects.filter(slug=slug).exists():
                slug = f"{base_slug}-{counter}"
                counter += 1
            self.slug = slug
        super().save(*args, **kwargs)


class Follower(TrackingModel):
    # User being followed (target)
    followed = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="followers"
    )
    # User doing the following (source)
    follower = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="following"
    )

    class Meta:
        constraints = [
            models.UniqueConstraint(fields=['followed', 'follower'], name='unique_follow_relation')
        ]

    def __str__(self):
        return f"{self.follower.username} follows {self.followed.username}"


class Like(TrackingModel):
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="user_likes"
    )
    recipe = models.ForeignKey(
        Recipe,
        on_delete=models.CASCADE,
        related_name="likes"
    )

    class Meta:
        constraints = [
            models.UniqueConstraint(fields=['user', 'recipe'], name='unique_like')
        ]

    def __str__(self):
        return f"{self.user.username} likes {self.recipe.title}"


class Comment(TrackingModel):
    recipe = models.ForeignKey(Recipe, on_delete=models.CASCADE, related_name='comments')
    author = models.ForeignKey(User, on_delete=models.CASCADE)
    body = models.TextField()
    active = models.BooleanField(default=True)  # To hide a comment, if needed

    class Meta(TrackingModel.Meta):
        ordering = ["created_on"]  # Show oldest comments first for better readability

    def __str__(self):
        return f"Comment by {self.author} on {self.recipe}"
