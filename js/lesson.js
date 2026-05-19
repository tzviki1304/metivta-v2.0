// ===================================================
// JS לדפי שיעור - סימון השלמת שיעור
// ===================================================

function getLessonNum() {
    const meta = document.querySelector('meta[name="lesson-num"]');
    return meta ? parseInt(meta.content) : null;
}

function markComplete() {
    const num = getLessonNum();
    if (!num) return;

    const completed = JSON.parse(localStorage.getItem('fullCourseProgress') || '[]');
    if (!completed.includes(num)) {
        completed.push(num);
        localStorage.setItem('fullCourseProgress', JSON.stringify(completed));
    }
    updateButton();
    alert('כל הכבוד! 🎉 השיעור סומן כהושלם.');
}

function updateButton() {
    const btn = document.getElementById('mark-complete');
    if (!btn) return;

    const num = getLessonNum();
    const completed = JSON.parse(localStorage.getItem('fullCourseProgress') || '[]');

    if (completed.includes(num)) {
        btn.textContent = '✓ השיעור הושלם';
        btn.classList.add('done');
    } else {
        btn.textContent = 'סמן שיעור כהושלם';
        btn.classList.remove('done');
    }
}

document.addEventListener('DOMContentLoaded', updateButton);
