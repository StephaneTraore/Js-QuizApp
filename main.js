import './style.css'
import { Questions } from './questions';

const app = document.querySelector('#app');
const startButton = document.querySelector('#start');

startButton.addEventListener('click', startQuiz);

function startQuiz(event){
  event.stopPropagation();
  let currentQuestion = 0;
  let score = 0;

  
  displayQuestion(currentQuestion);

  function clean()
  {
    while(app.firstElementChild)
    {
      app.firstElementChild.remove();
    }

    const progress = getProgressBar(Questions.length, currentQuestion);
    app.appendChild(progress);
  }



  function displayQuestion(index){

    clean();
    const question = Questions[index];

    if(!question) {
      // Quiz terminer.
      displayFinishMessage();
      return;
    }

    //affiche la question
    const title = getTitleElement(question.question);
    app.appendChild(title);
    //affiche les reponses
    const answerDiv = createAnswers(question.answers);
    app.appendChild(answerDiv);

    //creer un button pour soumetttre les reponses.
    const submitButton = getsubmitButton();
    submitButton.addEventListener('click', submit);
    app.appendChild(submitButton);


  }

  //function pour soumettre la reponse
  function submit()
  {
    
    const selectedAnswer = app.querySelector('input[name = "answer"]:checked');
   
    const value = selectedAnswer.value;
    const question = Questions[currentQuestion];
    const isCorrect = question.correct === value;


    if(isCorrect)
    {
      score++;

    }

    showFeedback(isCorrect, question.correct, value);
    displayNextQuestionButton(); //appelle de la function pour afficher la question suivante.
    disableAllAnswers();
    
    
  }

  //function pour afficher la question suivante
  function displayNextQuestionButton()
  {
    const TIMEOUT = 4000;
    let remainingTimeout = TIMEOUT;
    app.querySelector('button').remove();

    const nextButton = document.createElement('button');
    nextButton.innerText = `Question suivante dans (${remainingTimeout/1000}s)`;
    app.appendChild(nextButton);

   const interval = setInterval(()=> 
    {
      remainingTimeout-=1000;
      nextButton.innerText = `Question suivante dans  (${remainingTimeout / 1000}s)`;
    },1000)

    const timeout = setTimeout(()=>
    {          
      handleNextQuestion();
    },TIMEOUT);

    const handleNextQuestion = () =>
    { 
      
      clearInterval(interval);
      clearTimeout(timeout);
      currentQuestion++;
      displayQuestion(currentQuestion);
    }

    nextButton.addEventListener('click', ()=>
    {
      handleNextQuestion();
    }); 

    
  }


  //function feedback
  function showFeedback(isCorrect, correct, answer)
  {
    const correctAnswerId = formatId(correct);
    const correctElement = document.querySelector(`label[for="${correctAnswerId}"]`)

    const selectedAnswerId = formatId(answer);
    const selectedElement = document.querySelector(`label[for="${selectedAnswerId}"]`)

    if(isCorrect)
    {
      selectedElement.classList.add('correct');

    }
    else
    {
      selectedElement.classList.add('incorrect');
      correctElement.classList.add('correct');


    }

  }

  //function pour afficher les reponses
  function createAnswers(answers)
  {
    const answerDiv = document.createElement('div');
    answerDiv.classList.add('answer');
    for( const answer of answers)
    {
      const label = getAnswerElement(answer);
      answerDiv.appendChild(label);
    
    }
     //afficher les reponses
     return answerDiv;
  }

  //function pour afficher le message de la fin

  function displayFinishMessage()
  {
  const h1 = document.createElement('h1');
  h1.innerText = "Bravo ! tu as terminé le quiz";
  const p = document.createElement('p');
  p.innerText = `Tu as eu ${score} sur ${Questions.length} points !`;
  app.appendChild(h1);
  app.appendChild(p);
  }

  //function progress bar
  function getProgressBar(max, value)
  {
    const progress = document.createElement('progress');
    progress.setAttribute('max', max);
    progress.setAttribute('value', value);
    return progress;

  }
 
}

  

  //function pour recuperer les question.
  function getTitleElement(text)
  {
    const title = document.createElement('h3');
    title.innerHTML = text;
    return title;
  }

  //function pour formatter les id des element qu'on cree
  function formatId(text)
  {
    return text.replaceAll('', '-').replaceAll('"', "'").toLowerCase();
  }

  //function pour recuperer les reponses.
  function getAnswerElement(text)
  {
    const label = document.createElement('label');
    label.innerText = text;
    const input = document.createElement('input');
    const id = formatId(text);
    input.id = id;
    label.htmlFor = id;
    input.setAttribute('type', 'radio');
    input.setAttribute('name', 'answer');
    input.setAttribute('value', text);
    label.appendChild(input);
    return label;
  }

  //function pour soumettre les reponses

  function getsubmitButton()
  {
    const submitButton = document.createElement('button');
    submitButton.innerText = 'Soumettre';
    return submitButton;
  }

   //function pour desactiver les autres apres soumission
   function disableAllAnswers()
   {
     const radioInputs = document.querySelectorAll('input[type="radio"]');
     for (const radio of radioInputs)
     { 
       radio.disabled = true;
     }
 
   }

 


