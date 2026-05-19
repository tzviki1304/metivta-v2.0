// ===================================================
// הקורס המלא - JavaScript ראשי
// ניהול התקדמות ושמירה ב-LocalStorage
// ===================================================

const TOTAL_LESSONS = 25;
const STORAGE_KEY = 'fullCourseProgress';

// טוען את ההתקדמות מה-LocalStorage
function loadProgress() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

// שומר את ההתקדמות ב-LocalStorage
function saveProgress(completedLessons) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completedLessons));
}

// מסמן שיעור כהושלם
function markLessonComplete(lessonNum) {
    const completed = loadProgress();
    if (!completed.includes(lessonNum)) {
        completed.push(lessonNum);
        saveProgress(completed);
    }
}

// בודק אם שיעור הושלם
function isLessonComplete(lessonNum) {
    return loadProgress().includes(lessonNum);
}

// מאפס את ההתקדמות
function resetProgress() {
    if (confirm('האם אתם בטוחים שאתם רוצים לאפס את כל ההתקדמות?')) {
        localStorage.removeItem(STORAGE_KEY);
        location.reload();
    }
}

// מעדכן את ה-UI בדף הבית
function updateHomePage() {
    const completed = loadProgress();

    // עדכון פס התקדמות
    const progressText = document.getElementById('progress-text');
    const progressFill = document.getElementById('progress-fill');
    if (progressText && progressFill) {
        progressText.textContent = `התקדמות: ${completed.length} מתוך ${TOTAL_LESSONS} שיעורים`;
        const percent = (completed.length / TOTAL_LESSONS) * 100;
        progressFill.style.width = percent + '%';
    }

    // סימון שיעורים שהושלמו
    document.querySelectorAll('.lesson-link').forEach(link => {
        const lessonNum = parseInt(link.dataset.lesson);
        if (completed.includes(lessonNum)) {
            link.classList.add('completed');
        }
    });
}

// אתחול בטעינת הדף
document.addEventListener('DOMContentLoaded', () => {
    updateHomePage();
});
