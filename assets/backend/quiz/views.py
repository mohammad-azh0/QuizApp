from django.http import JsonResponse
from .models import Category, Question
import random


def get_categories(request):
    categories = Category.objects.all()
    data = {
        "trivia_categories": [{"id": cat.id, "name": cat.name} for cat in categories]
    }
    return JsonResponse(data)


def get_questions(request):
    # دریافت پارامترها با مقادیر پیش‌فرض
    amount = int(request.GET.get('amount', 5))
    category_id = request.GET.get('category')
    difficulty = request.GET.get('difficulty')  # دریافت پارامتر difficulty

    # فیلتر کردن سوالات بر اساس پارامترها
    queryset = Question.objects.all()

    if category_id:
        queryset = queryset.filter(category_id=category_id)

    # اضافه کردن فیلتر difficulty در صورت وجود
    if difficulty:
        queryset = queryset.filter(difficulty=difficulty)

    # تبدیل به لیست و انتخاب تصادفی
    questions_list = list(queryset)

    # بررسی خالی بودن نتیجه
    if not questions_list:
        return JsonResponse({"response_code": 1, "results": []})

    # اگر تعداد سوالات موجود کمتر از درخواست باشد، همه را برمی‌گردانیم
    selected_questions = random.sample(questions_list, min(len(questions_list), amount))

    # ساختاردهی خروجی
    results = []
    for q in selected_questions:
        results.append({
            "category": q.category.name,
            "type": "multiple",
            "difficulty": q.difficulty,
            "question": q.question,
            "correct_answer": q.correct_answer,
            "incorrect_answers": [q.incorrect_answer_1, q.incorrect_answer_2, q.incorrect_answer_3]
        })

    return JsonResponse({"response_code": 0, "results": results})
