import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "quiz_project.settings")
django.setup()

from quiz.models import Course, Question

# ✅ Create Courses
html_course, _ = Course.objects.get_or_create(name="HTML Fundamentals", time_limit=15)
python_course, _ = Course.objects.get_or_create(name="Python Basics", time_limit=15)

# ✅ 10 HTML Questions
html_questions = [
    ("HTML stands for?", "Hyper Text Markup Language", "Home Tool Markup", "Hyperlinks Text Language", "Hyper Transfer Markup", "A"),
    ("Which tag creates a hyperlink?", "<a>", "<link>", "<url>", "<href>", "A"),
    ("Which tag for largest heading?", "<h6>", "<h1>", "<h3>", "<h4>", "B"),
    ("Which inserts line break?", "<break>", "<br>", "<lb>", "<line>", "B"),
    ("Correct comment syntax?", "<!-- comment -->", "// comment", "# comment", "/* comment */", "A"),
    ("Which tag displays image?", "<image>", "<img>", "<pic>", "<src>", "B"),
    ("Attribute for image source:", "src", "href", "url", "link", "A"),
    ("Which tag defines table row?", "<row>", "<tr>", "<td>", "<table-row>", "B"),
    ("Which creates ordered list?", "<ul>", "<ol>", "<li>", "<order>", "B"),
    ("Which tag defines navigation?", "<nav>", "<menu>", "<link>", "<href>", "A"),
]

# ✅ 10 Python Questions
python_questions = [
    ("Who developed Python?", "Brendan Eich", "Guido van Rossum", "Dennis Ritchie", "Mark Zuckerberg", "B"),
    ("Python is ___ language?", "Compiled", "Interpreted", "Machine", "Binary", "B"),
    ("Correct file extension for Python?", ".pt", ".py", ".python", ".pyt", "B"),
    ("Which keyword defines function?", "fun", "def", "function", "method", "B"),
    ("Which data type is immutable?", "List", "Tuple", "Dict", "Set", "B"),
    ("Which operator for exponent?", "*", "**", "^", "%", "B"),
    ("Which converts to integer?", "str()", "int()", "char()", "float()", "B"),
    ("Which keyword ends loop?", "stop", "skip", "break", "kill", "C"),
    ("Range(5) gives elements till?", "0–5", "1–5", "0–4", "2–5", "C"),
    ("Operator that checks identity?", "==", "is", "equals", "same", "B"),
]

# ✅ Insert Questions
def seed_questions():
    for q in html_questions:
        Question.objects.get_or_create(
            course=html_course,
            text=q[0],
            option_a=q[1],
            option_b=q[2],
            option_c=q[3],
            option_d=q[4],
            correct_answer=q[5],
        )

    for q in python_questions:
        Question.objects.get_or_create(
            course=python_course,
            text=q[0],
            option_a=q[1],
            option_b=q[2],
            option_c=q[3],
            option_d=q[4],
            correct_answer=q[5],
        )

    print("✅ Seed completed! 20 questions added.")

# Run Seeder
if __name__ == "__main__":
    seed_questions()
