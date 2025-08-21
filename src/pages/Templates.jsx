import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useAuth } from '../contexts/authContext';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { FileText, CheckCircle, ArrowRight, Star, Zap, Trophy } from 'lucide-react';

const RESUME_TEMPLATES = [
  {
    id: 'professional',
    name: 'Executive Elite',
    description: 'Premium template for senior executives and leaders',
    atsScore: 87,
    image: 'https://imgs.search.brave.com/UJMk2J4MHi1u3WMLJta8CEHtohO_Wm5kmclasip6nDw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9kMjV6/Y3R0emY0NGk1OS5j/bG91ZGZyb250Lm5l/dC9wcm9mZXNzaW9u/YWwtcmVzdW1lLXRl/bXBsYXRlLnBuZw',
    features: ['ATS Optimized', 'Executive Style', 'Modern Layout'],
    popular: true
  },
 
];

const PopularBadge = () => (
  <div className="absolute -top-1 -right-1 z-10">
    <div className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg shadow-lg flex items-center gap-1">
      <Star className="w-3 h-3" />
      Popular
    </div>
  </div>
);

const ATSScoreBadge = ({ score }) => {
  const getScoreColor = (score) => {
    if (score >= 95) return 'bg-primary';
    if (score >= 90) return 'bg-secondary';
    return 'bg-muted';
  };

  return (
    <Badge className={`${getScoreColor(score)}`}>
      <Zap className="w-3 h-3 mr-1" />
      <span className="font-semibold">{score}% </span>
      <span className="text-xs opacity-90">ATS</span>
    </Badge>
  );
};

const TemplateCard = ({ template, onSelect }) => {
  const { user, signInWithGoogle } = useAuth();

  const handleTemplateClick = () => {
    if (user) {
      onSelect(template);
    } else {
      signInWithGoogle();
    }
  };

  return (
    <Card className="relative overflow-hidden transition-all duration-300 hover:shadow-xl border-border">
      {template.popular && <PopularBadge />}
      <CardHeader className="space-y-2">
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <CardTitle className="text-xl font-bold text-foreground">
              {template.name}
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              {template.description}
            </CardDescription>
          </div>
          <ATSScoreBadge  score={template.atsScore} />
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="relative aspect-[3/4] rounded-xl overflow-hidden group">
          <img
            src={template.image}
            alt={template.name}
            className="object-cover w-full h-full transform transition-all duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {template.features.map((feature) => (
              <div
                key={feature}
                className="flex items-center text-sm bg-secondary text-secondary-foreground rounded-full px-3 py-1.5 shadow-sm"
              >
                <CheckCircle className="w-4 h-4 mr-1.5 text-primary" />
                {feature}
              </div>
            ))}
          </div>
          <Button
            onClick={handleTemplateClick}
            variant="default"
            className="w-full gap-2"
          >
            {user ? 'Use Template' : 'Sign in to Use Template'}
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

const ResumeTemplates = () => {
  const navigate = useNavigate();

  const handleTemplateSelect = (template) => {
    navigate(`/builder/${template.id}`);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="flex flex-col items-center justify-center gap-2 mb-4">
            <Trophy className="w-8 h-8 text-primary" />
            <h1 className="text-4xl font-bold text-foreground">
              Premium Resume Templates
            </h1>
          </div>
          <p className="text-lg text-muted-foreground">
            Create a standout resume with our professionally designed, ATS-optimized templates.
            Each template is crafted to help you land your dream job.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 pt-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-primary" />
              <span className="text-sm text-muted-foreground">ATS-Optimized</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-primary" />
              <span className="text-sm text-muted-foreground"> Free of Cost </span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-primary" />
              <span className="text-sm text-muted-foreground">Professional Design</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-primary" />
              <span className="text-sm text-muted-foreground">Easy Customization</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {RESUME_TEMPLATES.map((template) => (
            <TemplateCard
              key={template.id}
              template={template}
              onSelect={handleTemplateSelect}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResumeTemplates;