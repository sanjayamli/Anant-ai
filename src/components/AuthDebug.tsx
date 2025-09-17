import React, { useState } from 'react';
import { Button } from './ui/button';
import { Alert, AlertDescription } from './ui/alert';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';
import { ChevronDown, Bug, RefreshCw } from 'lucide-react';
import { supabase } from '../utils/supabase/client';
import { projectId, publicAnonKey } from '../utils/supabase/info';

export function AuthDebug() {
  const [isOpen, setIsOpen] = useState(false);
  const [debugInfo, setDebugInfo] = useState<any>(null);
  const [isChecking, setIsChecking] = useState(false);

  const checkAuthStatus = async () => {
    setIsChecking(true);
    try {
      // Get current session
      const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
      
      // Try to get user
      const { data: userData, error: userError } = await supabase.auth.getUser();

      // Check server health
      const serverResponse = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-89db2bf5/health`, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
        },
      });
      const serverHealth = await serverResponse.json();

      setDebugInfo({
        session: {
          data: sessionData,
          error: sessionError,
        },
        user: {
          data: userData,
          error: userError,
        },
        server: {
          status: serverResponse.status,
          data: serverHealth,
        },
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      console.error('Debug check failed:', error);
      setDebugInfo({
        error: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date().toISOString(),
      });
    } finally {
      setIsChecking(false);
    }
  };

  return (
    <div className="border border-dashed border-muted-foreground/30 rounded-lg p-3">
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CollapsibleTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-between p-2 h-auto"
          >
            <div className="flex items-center gap-2">
              <Bug className="h-4 w-4" />
              <span className="text-xs">Auth Debug Panel</span>
            </div>
            <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
          </Button>
        </CollapsibleTrigger>
        
        <CollapsibleContent className="mt-3 space-y-3">
          <Button
            onClick={checkAuthStatus}
            disabled={isChecking}
            size="sm"
            variant="outline"
            className="w-full"
          >
            {isChecking ? (
              <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <Bug className="h-4 w-4 mr-2" />
            )}
            Check Auth Status
          </Button>

          {debugInfo && (
            <Alert>
              <AlertDescription>
                <div className="space-y-2">
                  <div className="text-xs font-medium">Debug Information:</div>
                  <pre className="text-xs overflow-auto max-h-40 bg-muted p-2 rounded">
                    {JSON.stringify(debugInfo, null, 2)}
                  </pre>
                </div>
              </AlertDescription>
            </Alert>
          )}

          <div className="text-xs text-muted-foreground">
            <div className="space-y-1">
              <div><strong>Troubleshooting tips:</strong></div>
              <div>• Create an account using the signup form</div>
              <div>• Check that your email exactly matches signup</div>
              <div>• Try logging out and back in</div>
              <div>• Check browser console for errors</div>
            </div>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}