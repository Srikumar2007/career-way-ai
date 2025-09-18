import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  CheckCircle, 
  Circle, 
  Clock, 
  Target, 
  TrendingUp, 
  Award,
  BarChart3,
  Sparkles
} from "lucide-react";
import { toast } from "sonner";

interface Question {
  id: number;
  question: string;
  options: string[];
  category: string;
}

const Assessment = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number }>({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const questions: Question[] = [
    {
      id: 1,
      question: "Which programming language are you most comfortable with?",
      options: ["JavaScript", "Python", "Java", "C++", "I'm new to programming"],
      category: "Technical Skills"
    },
    {
      id: 2,
      question: "How do you prefer to learn new skills?",
      options: ["Hands-on projects", "Online courses", "Reading documentation", "Mentorship", "Trial and error"],
      category: "Learning Style"
    },
    {
      id: 3,
      question: "What type of work environment motivates you most?",
      options: ["Fast-paced startup", "Large corporation", "Remote work", "Creative agency", "Freelancing"],
      category: "Work Environment"
    },
    {
      id: 4,
      question: "Which career goal is most important to you?",
      options: ["High salary", "Work-life balance", "Career growth", "Making an impact", "Job security"],
      category: "Career Goals"
    },
    {
      id: 5,
      question: "How comfortable are you with public speaking?",
      options: ["Very comfortable", "Somewhat comfortable", "Neutral", "Somewhat uncomfortable", "Very uncomfortable"],
      category: "Soft Skills"
    },
    {
      id: 6,
      question: "Which industry interests you most?",
      options: ["Technology", "Healthcare", "Finance", "Education", "Creative Industries"],
      category: "Industry Preference"
    }
  ];

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: answerIndex
    }));
  };

  const handleNext = () => {
    if (selectedAnswers[currentQuestion.id] === undefined) {
      toast.error("Please select an answer before continuing.");
      return;
    }

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setIsCompleted(true);
      generateResults();
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const generateResults = () => {
    setTimeout(() => {
      setShowResults(true);
      toast.success("Assessment completed! Here are your personalized results.");
    }, 2000);
  };

  const restartAssessment = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setIsCompleted(false);
    setShowResults(false);
  };

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-muted/30 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
              Assessment Complete!
            </h1>
            <p className="text-muted-foreground text-lg">
              Here's your personalized career analysis
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Career Match */}
            <Card className="shadow-card bg-gradient-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-primary" />
                  Best Career Match
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-4xl mb-2">💻</div>
                  <h3 className="text-xl font-semibold mb-2">Full Stack Developer</h3>
                  <Badge className="bg-gradient-primary text-white mb-4">92% Match</Badge>
                  <p className="text-sm text-muted-foreground">
                    Based on your technical skills and learning preferences, 
                    a full stack development career aligns perfectly with your profile.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Skill Analysis */}
            <Card className="shadow-card bg-gradient-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  Skill Analysis
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Technical Skills</span>
                    <span>85%</span>
                  </div>
                  <Progress value={85} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Communication</span>
                    <span>70%</span>
                  </div>
                  <Progress value={70} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Leadership</span>
                    <span>65%</span>
                  </div>
                  <Progress value={65} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Problem Solving</span>
                    <span>90%</span>
                  </div>
                  <Progress value={90} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recommendations */}
          <Card className="shadow-card bg-gradient-card border-0 mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                Personalized Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 rounded-lg bg-muted/50">
                  <TrendingUp className="h-8 w-8 text-primary mx-auto mb-2" />
                  <h4 className="font-semibold mb-2">Skills to Develop</h4>
                  <div className="space-y-1">
                    <Badge variant="outline">React.js</Badge>
                    <Badge variant="outline">Node.js</Badge>
                    <Badge variant="outline">AWS</Badge>
                  </div>
                </div>
                
                <div className="text-center p-4 rounded-lg bg-muted/50">
                  <Award className="h-8 w-8 text-accent mx-auto mb-2" />
                  <h4 className="font-semibold mb-2">Recommended Courses</h4>
                  <p className="text-sm text-muted-foreground">
                    Full Stack Web Development
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Cloud Computing Basics
                  </p>
                </div>
                
                <div className="text-center p-4 rounded-lg bg-muted/50">
                  <Target className="h-8 w-8 text-career-success mx-auto mb-2" />
                  <h4 className="font-semibold mb-2">Career Path</h4>
                  <p className="text-sm text-muted-foreground">
                    Junior Developer → Senior Developer → Tech Lead
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="text-center">
            <Button 
              onClick={restartAssessment}
              className="bg-gradient-primary hover:shadow-glow transition-all mr-4"
            >
              Take Again
            </Button>
            <Button variant="outline">
              View Detailed Report
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (isCompleted && !showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-muted/30 py-8 flex items-center justify-center">
        <Card className="shadow-card bg-gradient-card border-0 max-w-md mx-auto">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Analyzing Your Responses...</h3>
            <p className="text-muted-foreground mb-4">
              Our AI is creating personalized career recommendations for you
            </p>
            <Progress value={75} className="h-2" />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/30 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
            Career Skills Assessment
          </h1>
          <p className="text-muted-foreground text-lg">
            Answer these questions to get personalized career recommendations
          </p>
        </div>

        {/* Progress */}
        <Card className="shadow-card bg-gradient-card border-0 mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Progress</span>
              <span className="text-sm text-muted-foreground">
                {currentQuestionIndex + 1} of {questions.length}
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </CardContent>
        </Card>

        {/* Question */}
        <Card className="shadow-card bg-gradient-card border-0">
          <CardHeader>
            <div className="flex items-center justify-between">
              <Badge variant="outline">{currentQuestion.category}</Badge>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span className="text-sm">~2 min remaining</span>
              </div>
            </div>
            <CardTitle className="text-xl mt-4">
              {currentQuestion.question}
            </CardTitle>
          </CardHeader>
          
          <CardContent className="space-y-3">
            {currentQuestion.options.map((option, index) => (
              <div
                key={index}
                onClick={() => handleAnswerSelect(index)}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all hover:shadow-sm ${
                  selectedAnswers[currentQuestion.id] === index
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  {selectedAnswers[currentQuestion.id] === index ? (
                    <CheckCircle className="h-5 w-5 text-primary" />
                  ) : (
                    <Circle className="h-5 w-5 text-muted-foreground" />
                  )}
                  <span>{option}</span>
                </div>
              </div>
            ))}
          </CardContent>
          
          <div className="p-6 pt-0">
            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentQuestionIndex === 0}
              >
                Previous
              </Button>
              <Button
                onClick={handleNext}
                className="bg-gradient-primary hover:shadow-glow transition-all"
              >
                {currentQuestionIndex === questions.length - 1 ? 'Complete' : 'Next'}
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Assessment;