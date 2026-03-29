from django.apps import AppConfig


class CooknookConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "cooknook"

    def ready(self):
        # Import signals so Django knows to load them
        import cooknook.signals
