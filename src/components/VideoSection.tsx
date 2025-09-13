import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Volume2, VolumeX, Captions } from "lucide-react";

const VideoSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showCaptions, setShowCaptions] = useState(true);

  return (
    <section id="video" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            AI Video Guide
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Watch our AI-powered educational video that explains the difference between account types in simple, easy-to-understand language.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-card shadow-strong">
            <CardHeader>
              <CardTitle className="text-2xl text-center text-foreground">
                Understanding DBT Enabled Accounts for Scholarships
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Video Player Placeholder */}
              <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
                <div className="absolute inset-0 bg-gradient-primary/20 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Play className="w-12 h-12 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">
                      AI Educational Video
                    </h3>
                    <p className="text-white/80 mb-4">
                      Duration: 5:30 minutes
                    </p>
                    {!isPlaying && (
                      <Button 
                        variant="hero" 
                        size="lg"
                        onClick={() => setIsPlaying(true)}
                        className="text-lg px-8"
                      >
                        <Play className="w-5 h-5 mr-2" />
                        Start Video
                      </Button>
                    )}
                  </div>
                </div>

                {/* Video Controls */}
                {isPlaying && (
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between bg-black/50 rounded-lg p-3">
                    <div className="flex items-center gap-3">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setIsPlaying(!isPlaying)}
                        className="text-white hover:bg-white/20"
                      >
                        <Play className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setIsMuted(!isMuted)}
                        className="text-white hover:bg-white/20"
                      >
                        {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                      </Button>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowCaptions(!showCaptions)}
                      className={`text-white hover:bg-white/20 ${showCaptions ? 'bg-white/20' : ''}`}
                    >
                      <Captions className="w-4 h-4" />
                    </Button>
                  </div>
                )}

                {/* Captions */}
                {isPlaying && showCaptions && (
                  <div className="absolute bottom-16 left-4 right-4 bg-black/70 text-white text-center p-3 rounded">
                    <p className="text-sm">
                      नमस्ते! आज हम सीखेंगे कि आधार लिंक्ड अकाउंट और DBT इनेबल्ड आधार सीडेड अकाउंट में क्या अंतर है...
                    </p>
                  </div>
                )}
              </div>

              {/* Video Features */}
              <div className="grid md:grid-cols-3 gap-4">
                <Card className="bg-primary/5 border-primary/20">
                  <CardContent className="p-4 text-center">
                    <Volume2 className="w-8 h-8 text-primary mx-auto mb-2" />
                    <h4 className="font-semibold text-foreground mb-1">Multi-language Audio</h4>
                    <p className="text-sm text-muted-foreground">Available in Hindi, English, and regional languages</p>
                  </CardContent>
                </Card>
                <Card className="bg-secondary/5 border-secondary/20">
                  <CardContent className="p-4 text-center">
                    <Captions className="w-8 h-8 text-secondary mx-auto mb-2" />
                    <h4 className="font-semibold text-foreground mb-1">Subtitles</h4>
                    <p className="text-sm text-muted-foreground">Closed captions for better understanding</p>
                  </CardContent>
                </Card>
                <Card className="bg-accent/5 border-accent/20">
                  <CardContent className="p-4 text-center">
                    <Play className="w-8 h-8 text-accent mx-auto mb-2" />
                    <h4 className="font-semibold text-foreground mb-1">Interactive Content</h4>
                    <p className="text-sm text-muted-foreground">Step-by-step visual explanations</p>
                  </CardContent>
                </Card>
              </div>

              {/* Video Transcript Preview */}
              <Card className="bg-muted/30">
                <CardHeader>
                  <CardTitle className="text-lg text-foreground">Video Transcript (Preview)</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-muted-foreground">
                  <p>
                    <strong>AI Narrator:</strong> "नमस्ते! मैं आपको समझाऊंगा कि क्यों आपका आधार लिंक्ड बैंक अकाउंट स्कॉलरशिप के लिए पर्याप्त नहीं है..."
                  </p>
                  <p>
                    <strong>Translation:</strong> "Hello! I will explain to you why your Aadhaar linked bank account is not sufficient for scholarships..."
                  </p>
                  <p>
                    <strong>AI Narrator:</strong> "DBT का मतलब है Direct Beneficiary Transfer. यह एक विशेष प्रकार का account है जो government payments receive करने के लिए जरूरी है..."
                  </p>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;