import { FileText, Heart } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export interface Document {
  id: string;
  title: string;
  summary: string;
  isFavorite?: boolean;
}

interface DocumentCardProps {
  document: Document;
  onOpen?: (doc: Document) => void;
  onToggleFavorite?: (doc: Document) => void;
}

export function DocumentCard({ 
  document, 
  onOpen, 
  onToggleFavorite 
}: DocumentCardProps) {
  const [isFavorite, setIsFavorite] = useState(document.isFavorite || false);
  const navigate = useNavigate();

  const handleFavoriteToggle = () => {
    setIsFavorite(!isFavorite);
    onToggleFavorite?.(document);
  };

  return (
    <Card className="group hover-lift bg-card/80 backdrop-blur-sm border-border/50 shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="p-3 rounded-lg bg-primary/10 text-primary">
            <FileText className="h-6 w-6" />
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleFavoriteToggle}
            className="opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-full hover:bg-primary/10"
          >
            <Heart
              className={`h-5 w-5 transition-colors duration-300 ${
                isFavorite ? "fill-red-500 text-red-500" : "text-muted-foreground hover:text-red-500"
              }`}
            />
          </Button>
        </div>
        <CardTitle className="line-clamp-2 text-lg font-semibold mt-2">{document.title}</CardTitle>
      </CardHeader>
      <CardContent className="pb-3">
        <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
          {document.summary}
        </p>
      </CardContent>
      <CardFooter>
        <Button 
          variant="default" 
          className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground"
          onClick={() => navigate(`/document/${document.id}`)}
        >
          View Details
        </Button>
      </CardFooter>
    </Card>
  );
}
