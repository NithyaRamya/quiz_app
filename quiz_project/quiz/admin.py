from django.contrib import admin
from .models import Course, Question, Result

admin.site.register(Question)
admin.site.register(Course)


class ResultAdmin(admin.ModelAdmin):
    list_display = ('student', 'course', 'score', 'date_taken')
    list_filter = ('course', 'student')
    search_fields = ('student__username', 'course__name')

admin.site.register(Result, ResultAdmin)