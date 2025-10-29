from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import CourseViewSet, QuestionViewSet, ResultViewSet, course_detail

router = DefaultRouter()
router.register('courses', CourseViewSet)
router.register('questions', QuestionViewSet)
router.register('results', ResultViewSet)

urlpatterns = [
    path('', include(router.urls)),  # auto generates: /courses/, /questions/, etc.
    path('courses/<int:pk>/', course_detail),  # ✅ no 'api/' prefix here
    # path('api/', include(router.urls)),
]
