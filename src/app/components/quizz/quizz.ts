import { Component, computed, signal } from '@angular/core';
import quizz_questions from '../../../../public/assets/data/quizz_questions.json';

interface Option {
  id: number;
  name: string;
  alias: string;
}

interface Question {
  id: number;
  question: string;
  options: Option[];
}

interface Quiz {
  title: string;
  questions: Question[];
  results: Record<string, string>;
}

@Component({
  selector: 'app-quizz',
  standalone: true,
  templateUrl: './quizz.html',
  styleUrl: './quizz.css',
})
export class Quizz {

  readonly quiz = quizz_questions as Quiz;

  // estado
  questionIndex = signal(0);
  answers = signal<string[]>([]);
  finished = signal(false);
  answerSelected = signal('');

  // pergunta atual (derivada automaticamente)
  questionSelected = computed(() => {
    return this.quiz.questions[this.questionIndex()];
  });

  title = this.quiz.title;

  playerChoose(optionAlias: string) {
    this.answers.update(list => [...list, optionAlias]);

    const nextIndex = this.questionIndex() + 1;

    if (nextIndex < this.quiz.questions.length) {
      this.questionIndex.set(nextIndex);
      return;
    }

    const result = this.checkResult(this.answers());
    this.answerSelected.set(this.quiz.results[result]);
    this.finished.set(true);
  }

  checkResult(answers: string[]): string {
    const counter = new Map<string, number>();

    for (const answer of answers) {
      counter.set(answer, (counter.get(answer) ?? 0) + 1);
    }

    return [...counter.entries()]
      .sort((a, b) => b[1] - a[1])[0][0];
  }
}