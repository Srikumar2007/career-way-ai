import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Star, 
  Clock, 
  Users, 
  BookOpen, 
  Search,
  Filter,
  TrendingUp,
  Award
} from "lucide-react";

const Courses = () => {
  const courses = [
    {
      id: 1,
      title: "Full Stack Web Development",
      provider: "Tech Academy",
      rating: 4.8,
      students: 12543,
      duration: "12 weeks",
      level: "Beginner",
      price: "$299",
      image: "🚀",
      tags: ["React", "Node.js", "MongoDB"],
      recommended: true
    },
    {
      id: 2,
      title: "Data Science & Machine Learning",
      provider: "DataPro Institute",
      rating: 4.9,
      students: 8765,
      duration: "16 weeks",
      level: "Intermediate",
      price: "$399",
      image: "📊",
      tags: ["Python", "TensorFlow", "Statistics"],
      recommended: true
    },
    {
      id: 3,
      title: "Digital Marketing Mastery",
      provider: "Marketing Hub",
      rating: 4.7,
      students: 15632,
      duration: "8 weeks",
      level: "Beginner",
      price: "$199",
      image: "📱",
      tags: ["SEO", "Social Media", "Analytics"],
      recommended: false
    },
    {
      id: 4,
      title: "UI/UX Design Fundamentals",
      provider: "Design Studio",
      rating: 4.6,
      students: 9876,
      duration: "10 weeks",
      level: "Beginner",
      price: "$249",
      image: "🎨",
      tags: ["Figma", "Adobe XD", "User Research"],
      recommended: true
    },
    {
      id: 5,
      title: "Cybersecurity Essentials",
      provider: "SecureLearn",
      rating: 4.8,
      students: 6543,
      duration: "14 weeks",
      level: "Intermediate",
      price: "$349",
      image: "🔒",
      tags: ["Network Security", "Ethical Hacking", "Risk Assessment"],
      recommended: false
    },
    {
      id: 6,
      title: "Project Management Professional",
      provider: "Business Pro",
      rating: 4.7,
      students: 11234,
      duration: "6 weeks",
      level: "All Levels",
      price: "$179",
      image: "📋",
      tags: ["Agile", "Scrum", "Leadership"],
      recommended: true
    }
  ];

  const categories = [
    "All Courses", "Development", "Data Science", "Design", "Marketing", "Business", "Security"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/30 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
            AI-Recommended Courses
          </h1>
          <p className="text-muted-foreground text-lg">
            Discover courses tailored to your career goals and skill level
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="shadow-card bg-gradient-card border-0 mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search for courses..." 
                  className="pl-10"
                />
              </div>
              <Button variant="outline" className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                Filters
              </Button>
            </div>
            
            <div className="flex flex-wrap gap-2 mt-4">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={category === "All Courses" ? "default" : "outline"}
                  size="sm"
                  className={category === "All Courses" ? "bg-gradient-primary" : ""}
                >
                  {category}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recommended Section */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="h-5 w-5 text-primary" />
            <h2 className="text-2xl font-semibold">AI Recommended for You</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.filter(course => course.recommended).map((course) => (
              <Card key={course.id} className="shadow-card hover:shadow-hover transition-all bg-gradient-card border-0 group">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="text-3xl mb-2">{course.image}</div>
                    {course.recommended && (
                      <Badge className="bg-gradient-primary text-white">
                        <Award className="h-3 w-3 mr-1" />
                        Recommended
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">
                    {course.title}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">{course.provider}</p>
                </CardHeader>
                
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span>{course.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        <span>{course.students.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{course.duration}</span>
                    </div>
                    <Badge variant="outline">{course.level}</Badge>
                  </div>
                  
                  <div className="flex flex-wrap gap-1">
                    {course.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xl font-bold text-primary">{course.price}</span>
                    <Button className="bg-gradient-primary hover:shadow-glow transition-all">
                      <BookOpen className="h-4 w-4 mr-2" />
                      Enroll Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* All Courses */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">All Courses</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <Card key={course.id} className="shadow-card hover:shadow-hover transition-all bg-gradient-card border-0 group">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="text-3xl mb-2">{course.image}</div>
                    {course.recommended && (
                      <Badge className="bg-gradient-primary text-white">
                        <Award className="h-3 w-3 mr-1" />
                        Recommended
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">
                    {course.title}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">{course.provider}</p>
                </CardHeader>
                
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span>{course.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        <span>{course.students.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{course.duration}</span>
                    </div>
                    <Badge variant="outline">{course.level}</Badge>
                  </div>
                  
                  <div className="flex flex-wrap gap-1">
                    {course.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xl font-bold text-primary">{course.price}</span>
                    <Button variant="outline" className="group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                      <BookOpen className="h-4 w-4 mr-2" />
                      View Course
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Courses;