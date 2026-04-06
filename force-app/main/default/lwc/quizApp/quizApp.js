import { LightningElement,track } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class QuizApp extends LightningElement {
   @track playerName = '';
    @track email = '';
    @track showStartScreen = true;
    @track showQuiz = false;
    @track showResult = false;

    @track currentIndex = 0;
    @track optionSelected = false;
    @track score = 0;
    @track timer = 0;
    intervalId;

    questions = [
        {
            question: 'Which Event Behaviour determines whether the event can pass through Shadow Boundary?',
            options: ['Bubbles: true', 'Composed: true', 'Capture: true'],
            answer: 'Composed: true'
        },
        {
            question: 'What is the capital of India?',
            options: ['Mumbai', 'Chennai', 'New Delhi'],
            answer: 'New Delhi'
        }
    ];

    get currentQuestion() {
        return this.questions[this.currentIndex];
    }

    get isFirst() {
        return this.currentIndex === 0;
    }

    get isLast() {
        return this.currentIndex === this.questions.length - 1;
    }

    get formattedTime() {
        return String(this.timer).padStart(2, '0');
    }

    handleNameChange(event) {
        this.playerName = event.target.value;
    }

    handleEmailChange(event) {
        this.email = event.target.value;
    }

    startQuiz() {
        if (this.playerName && this.email) {
            this.showStartScreen = false;
            this.showQuiz = true;
            this.startTimer();
            this.showToast('Quiz Started', 'Answer the questions to score points!', 'info');
        } else {
            this.showToast('Error', 'Please enter Name and Email', 'error');
        }
    }

    startTimer() {
        this.timer = 0;
        this.intervalId = setInterval(() => {
            this.timer++;
        }, 1000);
    }

    handleAnswer(event) {
        const selected = event.target.label;
        if (selected === this.currentQuestion.answer) {
            this.score += 100;
        }
        this.optionSelected = true;
    }

    nextQuestion() {
        if (!this.isLast) {
            this.currentIndex++;
            this.optionSelected = false;
        }
    }

    prevQuestion() {
        if (!this.isFirst) {
            this.currentIndex--;
            this.optionSelected = false;
        }
    }

    finishQuiz() {
        clearInterval(this.intervalId);
        this.showQuiz = false;
        this.showResult = true;
        const message = this.score >= 100 ? '🎉 Great job!' : '👍 Good try!';
        this.showToast('Quiz Finished', message, 'success');
    }

    restartQuiz() {
    this.showResult = false;
    this.showQuiz = true;
    this.currentIndex = 0;
    this.score = 0;
    this.optionSelected = false;
    this.startTimer();
}
    closeResult() {
        this.showResult = false;
        this.showStartScreen = true;
        this.currentIndex = 0;
        this.score = 0;
        this.optionSelected = false;
    }

    showToast(title, message, variant) {
        this.dispatchEvent(new ShowToastEvent({ title, message, variant }));
    }
    
}