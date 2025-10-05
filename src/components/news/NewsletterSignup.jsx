import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Mail } from "lucide-react";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail("");
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
      <CardContent className="p-6 text-center">
        <div className="flex justify-center mb-4">
          <div className="bg-blue-100 p-3 rounded-full">
            <Mail className="w-6 h-6 text-blue-600" />
          </div>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          వార్తా సమాచారం పొందండి
        </h3>
        <p className="text-gray-600 mb-4">
          తాజా వార్తలను మీ ఇమెయిల్‌లో పొందండి
        </p>
        {isSubscribed ? (
          <div className="text-green-600 font-medium">
            సభ్యత్వం విజయవంతంగా నమోదు చేయబడింది!
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex gap-2 max-w-sm mx-auto">
            <Input
              type="email"
              placeholder="మీ ఇమెయిల్ చిరునామా"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
              సభ్యత్వం
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
