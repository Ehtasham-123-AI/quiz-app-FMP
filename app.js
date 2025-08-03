  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
  import { getDatabase, ref, set, onChildAdded, remove } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyDS9v21AeeXfdOHzUMeNJT_iBoTK_ncM6c",
    authDomain: "fmp-quiz-app-9dbfc.firebaseapp.com",
    projectId: "fmp-quiz-app-9dbfc",
    storageBucket: "fmp-quiz-app-9dbfc.firebasestorage.app",
    messagingSenderId: "633736868288",
    appId: "1:633736868288:web:8189ec145e94c0926fd825",
    measurementId: "G-NJKDB759VP"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const db = getDatabase(app);
  getAnalytics(app);

//   var quizAppRef = ref(db,`quizapp/${quiz_id}`);
//   add quiz in db
window.addQuiz = function (){
    var quiz_question = document.getElementById('quiz-question');
    var option_1 = document.getElementById('option-1');
    var option_2 = document.getElementById('option-2');
    var option_3 = document.getElementById('option-3');
    var option_4 = document.getElementById('option-4');
    var correct_ans = document.getElementById('correct-ans');
    if(!(quiz_question.value && option_1.value && option_2.value && option_3.value && option_4.value && correct_ans.value.trim())){
        alert("please enter the quiz question and options");
        return;
    }
    var quiz_id = Date.now().toString();
    var quiz_question_obj = {
        questions : {
        quiz_question : quiz_question.value,
        options : [
           option_1.value,
            option_2.value,
           option_3.value,
            option_4.value,
        ],
        correct_ans : correct_ans.value,
    }
}
     set(ref(db,`quizapp/${quiz_id}`),quiz_question_obj)
        alert("Quiz add sucessfully");
    quiz_question.value="",
    option_1.value="",
    option_2.value="",
    option_3.value="",
    option_4.value="",
    correct_ans.value=""
}
