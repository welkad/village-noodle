# cooknook/forms.py
from django import forms
from .models import Recipe, Restriction, Comment

from crispy_forms.helper import FormHelper
from crispy_forms.layout import Layout, Fieldset, Submit, Column, Row, HTML


class RecipeForm(forms.ModelForm):

    ingredients = forms.CharField(
        widget=forms.Textarea(attrs={'rows': 5, 'class': 'form-control'}),
        help_text="List each ingredient on a new line (e.g. 1 cup flour)."
    )

    instructions = forms.CharField(
        widget=forms.Textarea(attrs={'rows': 5, 'class': 'form-control'}),
        help_text="List each preperation step on a new line."
    )

    restrictions = forms.ModelChoiceField(
        queryset=Restriction.objects.all(),
        required=False,
        empty_label="None",
        label="Dietary Restrictions",
        widget=forms.Select(attrs={'class': 'form-select'}),
        help_text="Type of diet this recipe is for."
    )

    def __init__(self, *args, **kwargs):
        instance = kwargs.get('instance')  # Check if existing (i.e. this is an edit)
        button_label = 'Update Recipe' if instance and instance.pk else 'Save Recipe'

        super().__init__(*args, **kwargs)

        self.helper = FormHelper()        # Initialize the Helper
        self.helper.form_method = 'post'  # Define the method
        self.helper.form_action = ''      # Post to current URL
        self.helper.form_enctype = 'multipart/form-data'

        # Define custom layout structure
        self.helper.layout = Layout(
            # 1. Title and Basic info
            Fieldset (
                'Recipe Info',
                'title',
                'description',
                'image',
            ),

            # 2. Categories
            Fieldset (
                'Details',

                Row (
                    Column('prep_time_minutes', css_class='form-group col-md-4 mb-0'),
                    Column('cook_time_minutes', css_class='form-group col-md-4 mb-0'),
                    Column('servings', css_class='form-group col-md-4 mb-0'),
                ),

                Row (
                    Column('difficulty', css_class='form-group col-md-4 mb-0'),
                    Column('course_type', css_class='form-group col-md-4 mb-0'),
                    Column('restrictions', css_class='form-group col-md-4 mb-0'),
                ),
            ),

            # 3. Instructions, Ingredients
            Fieldset (
                'How to Prepare',
                'ingredients',
                'instructions',
            ),
            # Form Submission / Cancel Buttons
            Row (
                Column (
                    Submit('submit', button_label, css_class="btn btn-primary w-100 rounded-0", style="min-width: 140px;"),
                    css_class="col-auto",
                ),
                Column (
                    HTML("""
                        <button type="button"
                                name="cancel"
                                class="btn btn-outline-secondary w-100"
                                style="min-width: 140px; border-radius: 0;"
                                onclick="history.back()">
                            Cancel
                        </button>
                    """),
                    css_class="col-auto",
                ),
                css_class="mt-4",
            ),
        )


    class Meta:
        model = Recipe
        exclude = ('author', 'slug', 'created_on', 'updated_on', 'restrictions')

        labels = {
            'prep_time_minutes': 'Prep Time (in minutes)',
            'cook_time_minutes': 'Cook Time (in minutes)',
            'servings': 'Serving Size',
            'difficulty': 'Difficulty Level',
            'course_type': 'Category',
            'restrictions': 'Type of Diet',
            'image': 'Picture',
        }

        widgets = {
            'title': forms.TextInput(attrs={'class': 'form-control'}),
            'description': forms.TextInput(attrs={'class': 'form-control'}),
            'prep_time_minutes': forms.NumberInput(attrs={'class': 'form-control', 'min': 1}),
            'cook_time_minutes': forms.NumberInput(attrs={'class': 'form-control', 'min': 0}),
            'servings': forms.NumberInput(attrs={'class': 'form-control', 'min': 1}),
            'course_type': forms.Select(attrs={'class': 'form-select'}),
            'difficulty': forms.Select(attrs={'class': 'form-select'}),
            'image': forms.ClearableFileInput(attrs={'class': 'form-control'})
        }


class CommentForm(forms.ModelForm):
    class Meta:
        model = Comment
        fields = ('body',)
        widgets = {
            'body': forms.Textarea(attrs={
                'class': 'form-control',
                'placeholder': 'Add a comment...',
                'rows': 3,
                'style': 'resize: none;',
            }),
        }
