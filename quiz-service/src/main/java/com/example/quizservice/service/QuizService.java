package com.example.quizservice.service;

import com.example.quizservice.dao.QuizDao;
import com.example.quizservice.feign.QuizInterface;
import com.example.quizservice.model.QuestionWrapper;
import com.example.quizservice.model.Quiz;
import com.example.quizservice.model.Response;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class QuizService {

    @Autowired
    private QuizDao quizDao;

    @Autowired
    private QuizInterface quizInterface;

    public ResponseEntity<String> createQuiz(String category, int numQ, String title) {
        if (category == null || category.isBlank() || title == null || title.isBlank() || numQ <= 0) {
            return new ResponseEntity<>("Invalid quiz details", HttpStatus.BAD_REQUEST);
        }

        List<Integer> questionIds = quizInterface.getQuestionForQuiz(category, numQ).getBody();
        if (questionIds == null || questionIds.isEmpty()) {
            return new ResponseEntity<>("No questions found for category: " + category, HttpStatus.BAD_REQUEST);
        }

        Quiz quiz = new Quiz();
        quiz.setTitle(title);
        quiz.setQuestionIds(questionIds);
        Quiz savedQuiz = quizDao.save(quiz);

        return new ResponseEntity<>("Quiz created with ID: " + savedQuiz.getId(), HttpStatus.CREATED);
    }

    public ResponseEntity<List<QuestionWrapper>> getQuizQuestions(Integer id) {
        Quiz quiz = quizDao.findById(id).orElse(null);
        if (quiz == null) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }

        return quizInterface.getQuestionsFromId(quiz.getQuestionIds());
    }

    public ResponseEntity<Integer> calculateResult(Integer id, List<Response> responses) {
        Quiz quiz = quizDao.findById(id).orElse(null);
        if (quiz == null) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }

        List<Integer> quizQuestionIds = quiz.getQuestionIds();
        List<Response> filtered = responses.stream()
                .filter(r -> r != null && quizQuestionIds.contains(r.getId()))
                .toList();

        return quizInterface.getScore(filtered);
    }
}
