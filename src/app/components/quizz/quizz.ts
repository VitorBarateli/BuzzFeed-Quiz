import { Component } from '@angular/core';
import { NgIf, NgForOf } from '@angular/common';
import quizz_questions from '../../../../public/assets/data/quizz_questions.json'

@Component({
  selector: 'app-quizz',
  imports: [NgIf, NgForOf],
  templateUrl: './quizz.html',
  styleUrl: './quizz.css',
})
export class Quizz {

  title:string = ""

  question:any
  questionSelected:any

  answers:string[] = []
  answerSelected:string = ""

  questionIndex:number = 0
  questionMaxIndex:number = 0

  finished:boolean = false

  ngOnInit():void {
    if(quizz_questions){
      this.finished = false
      this.title = quizz_questions.title

      this.question = quizz_questions.questions
      this.questionSelected = this.question[this.questionIndex]

      this.questionIndex = 0
      this.questionMaxIndex = this.question.length
    }
  }

  playerChoose(value:string) {
    this.answers.push(value)
    this.nextStep()
  }

  async nextStep() {
    this.questionIndex += 1

    if(this.questionMaxIndex > this.questionIndex){
      this.questionSelected = this.question[this.questionIndex]
    } else {
      const finalAnswer:string = await this.checkResult(this.answers)
      this.finished = true
      this.answerSelected = quizz_questions.results[finalAnswer as keyof typeof quizz_questions.results]
    }
  }

  async checkResult(answers:string[]) {
    const result = answers.reduce((previous, current, i, arr) => {
      if(arr.filter(item => item === previous).length > arr.filter(item => item === current).length) {
        return previous
      } else{
        return current
      }
    })

    return result
  }
  
}
