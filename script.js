let QUESTIONS = [];
let USER = null;
let quizState = { idx: 0, answers: [], timeLeft: 15, modeFromReview: false };
let timerInt = null;
let MODE = 'login';
let breakdownOpen = false;

// Load questions.json
fetch('questions.json')
  .then(res => res.json())
  .then(data => {
    QUESTIONS = data;
    quizState.answers = Array(QUESTIONS.length).fill(-1);
    renderApp();
  });

// --- APP RENDER ---
function renderApp() {
    USER = localStorage.getItem('quizCurrentUser') || null;
    if(!USER) MODE = 'login';
    switch(MODE){
        case 'login': case 'signup': renderAuth(MODE); break;
        case 'quiz': renderQuiz(); break;
        case 'review': renderReview(); break;
        case 'score': renderScore(); break;
    }
}

// --- AUTH ---
function renderAuth(tab='login'){
    document.getElementById('auth-container').style.display='block';
    document.getElementById('quiz-container').style.display='none';
    document.getElementById('review-container').style.display='none';
    document.getElementById('score-container').style.display='none';

    document.getElementById('panel-login').style.display = tab==='login'?'block':'none';
    document.getElementById('panel-signup').style.display = tab==='signup'?'block':'none';
    document.getElementById('tab-login').classList.toggle('active', tab==='login');
    document.getElementById('tab-signup').classList.toggle('active', tab==='signup');

    // Tab buttons
    document.getElementById('tab-login').onclick = e=> { e.preventDefault(); renderAuth('login'); };
    document.getElementById('tab-signup').onclick = e=> { e.preventDefault(); renderAuth('signup'); };

    // Signup
    let signup = document.getElementById('signupForm');
    signup.onsubmit = function(e){
        e.preventDefault();
        let user = document.getElementById('signup-username').value.trim().toLowerCase();
        let pass = document.getElementById('signup-password').value;
        let pass2 = document.getElementById('signup-confirm').value;
        let err = document.getElementById('signup-error');
        let ok = document.getElementById('signup-success');
        err.style.display='none'; ok.style.display='none';
        if(!/^[a-z][a-z0-9_]{3,19}$/i.test(user)){ err.style.display='block'; err.textContent='Username: start w/ letter, 4-20 chars.'; return; }
        if(pass.length<5){ err.style.display='block'; err.textContent='Password must be 5+ chars!'; return; }
        if(pass!==pass2){ err.style.display='block'; err.textContent='Passwords do not match!'; return; }
        let users = JSON.parse(localStorage.getItem('quizUsers') || '{}');
        if(users[user]){ err.style.display='block'; err.textContent='Username exists!'; return; }
        users[user] = { password: pass };
        localStorage.setItem('quizUsers', JSON.stringify(users));
        ok.style.display='block'; ok.textContent='Account created! You can log in.';
        document.getElementById('signup-username').value='';
        document.getElementById('signup-password').value='';
        document.getElementById('signup-confirm').value='';
    };

    // Login
    let login = document.getElementById('loginForm');
    login.onsubmit = function(e){
        e.preventDefault();
        let user = document.getElementById('login-username').value.trim().toLowerCase();
        let pass = document.getElementById('login-password').value;
        let err = document.getElementById('login-error');
        err.style.display='none';
        if(!user || !pass){ err.style.display='block'; err.textContent='Fill in all fields.'; return; }
        let users = JSON.parse(localStorage.getItem('quizUsers') || '{}');
        if(!users[user] || users[user].password!==pass){ err.style.display='block'; err.textContent='Invalid username or password!'; return; }
        localStorage.setItem('quizCurrentUser', user);
        quizState.idx=0; quizState.answers=Array(QUESTIONS.length).fill(-1); quizState.timeLeft=15;
        MODE='quiz'; renderApp(); startTimer();
    };
}

// --- QUIZ ---
function renderQuiz(){
    stopTimer();
    document.getElementById('auth-container').style.display='none';
    document.getElementById('quiz-container').style.display='block';
    document.getElementById('review-container').style.display='none';
    document.getElementById('score-container').style.display='none';

    let i = quizState.idx;
    let q = QUESTIONS[i];
    let selected = quizState.answers[i];

    document.getElementById('quiz-progress').textContent=`Question ${i+1} of ${QUESTIONS.length}`;
    document.getElementById('quiz-question').textContent = q.question;

    const answersEl = document.getElementById('quiz-answers');
    answersEl.innerHTML='';
    q.choices.forEach((ch,ii)=>{
        const div = document.createElement('div');
        div.className = 'quiz-choice' + (selected===ii?' selected':'');
        div.textContent = ch;
        div.dataset.choice = ii;
        div.onclick = ()=>{
            quizState.answers[i]=ii;
            if(quizState.modeFromReview){
                quizState.modeFromReview=false;
                MODE='review';
                renderApp();
                return;
            }
            renderQuiz();
        };
        answersEl.appendChild(div);
    });

    const finishBtn = document.getElementById('finishBtn');
    finishBtn.style.display = i===QUESTIONS.length-1?'block':'none';
    finishBtn.onclick = ()=>{ stopTimer(); MODE='review'; renderApp(); };

    document.getElementById('prevBtn').disabled=i===0;
    document.getElementById('nextBtn').disabled=i===QUESTIONS.length-1;
    document.getElementById('prevBtn').onclick=()=>moveQuiz(i-1);
    document.getElementById('nextBtn').onclick=()=>moveQuiz(i+1);

    startTimer();
}

function moveQuiz(ii){
    stopTimer();
    quizState.idx=ii;
    quizState.timeLeft=15;
    renderQuiz();
}

function startTimer() {
    stopTimer(); // stop any existing timer
    quizState.timeLeft = 15; // reset timer to 15s for current question
    const timerEl = document.querySelector('.quiz-timer');
    if(timerEl) timerEl.textContent = quizState.timeLeft + "s";

    timerInt = setInterval(() => {
        quizState.timeLeft--;
        if(timerEl) timerEl.textContent = quizState.timeLeft + "s";

        if(quizState.timeLeft <= 0) {
            stopTimer();
            // If came from review, go back to review
            if(quizState.modeFromReview) {
                quizState.modeFromReview = false;
                MODE = "review";
                renderApp();
                return;
            }

            // Auto move to next question or review
            if(quizState.idx < QUESTIONS.length - 1) {
                moveQuiz(quizState.idx + 1);
            } else {
                MODE = "review";
                renderApp();
            }
        }
    }, 1000);
}

function stopTimer() {
    if(timerInt) clearInterval(timerInt);
    timerInt = null;
}


// --- REVIEW ---
function renderReview(){
    stopTimer();
    document.getElementById('auth-container').style.display='none';
    document.getElementById('quiz-container').style.display='none';
    document.getElementById('review-container').style.display='block';
    document.getElementById('score-container').style.display='none';

    const reviewList = document.getElementById('review-list');
    reviewList.innerHTML='';
    QUESTIONS.forEach((q,i)=>{
        let li = document.createElement('li');
        let ansText = quizState.answers[i]===-1?'<span class="ans-notanswered">Not answered</span>':q.choices[quizState.answers[i]];
        li.innerHTML=`<div><strong>Q${i+1}:</strong> ${q.question}<div style="margin-top:6px;">${ansText}</div></div>`;
        let btn = document.createElement('button');
        btn.textContent='Edit';
        btn.className='edit-btn';
        btn.onclick = ()=>{
            quizState.idx=i;
            quizState.timeLeft=15;
            quizState.modeFromReview=true;
            MODE='quiz';
            renderApp();
            startTimer();
        };
        li.appendChild(btn);
        reviewList.appendChild(li);
    });

    document.getElementById('submitBtn').onclick=()=>{
        MODE='score'; renderApp();
    };
}

// --- SCORE ---
function renderScore(){
    stopTimer();
    document.getElementById('auth-container').style.display='none';
    document.getElementById('quiz-container').style.display='none';
    document.getElementById('review-container').style.display='none';
    document.getElementById('score-container').style.display='block';

    let score=0;
    QUESTIONS.forEach((q,i)=>{ if(quizState.answers[i]===q.answer) score++; });
    document.getElementById('score-points').innerHTML=`Your Score: <span>${score} / ${QUESTIONS.length}</span>`;

    document.getElementById('restartBtn').onclick=()=>{
        quizState.idx=0; quizState.answers=Array(QUESTIONS.length).fill(-1); quizState.timeLeft=15;
        MODE='quiz'; renderApp(); startTimer();
    };

    document.getElementById('breakdownBtn').onclick=()=>{
        breakdownOpen=!breakdownOpen;
        const bd=document.getElementById('breakdownList');
        bd.style.display=breakdownOpen?'block':'none';
        if(breakdownOpen) renderBreakdown();
    };
}

function renderBreakdown(){
    let html='<ol>';
    QUESTIONS.forEach((q,i)=>{
        const userAns=quizState.answers[i];
        const correct=userAns===q.answer;
        html+=`<li><strong>Q${i+1}:</strong> ${q.question}<br>
        <b>Your answer:</b> ${userAns===-1?'<span class="ans-notanswered">Not answered</span>':`<span class="${correct?'ans-correct':'ans-wrong'}">${q.choices[userAns]}</span>`}<br>
        <b>Correct answer:</b> <span class="ans-correct">${q.choices[q.answer]}</span></li>`;
    });
    html+='</ol>';
    document.getElementById('breakdownList').innerHTML=html;
}

// --- LOGOUT ---
window.logout=function(){ localStorage.removeItem('quizCurrentUser'); location.reload(); };
