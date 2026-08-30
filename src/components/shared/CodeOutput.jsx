import { useState } from "react";
import PropTypes from "prop-types";
import { Check, Copy } from "lucide-react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";

const CodeOutput = ({ css, tailwind }) => {
    // Track which output format is currently selected.
    const [type, setType] = useState("css");

    // Manage clipboard state and copying behavior.
    const { copied, copy } = useCopyToClipboard();

    // Select the output based on the active format.
    const code = type === "css" ? css : tailwind;

    return (
        <aside className="flex flex-col w-64 min-h-dvh border-l border-sidebar-border bg-sidebar">
            {/* Output header with format switcher */}
            <div className="flex items-center justify-between p-4 border-b border-border">
                <span className="font-medium text-[10px] text-muted-foreground tracking-widest uppercase">
                    Output
                </span>

                {/* Switch between CSS and Tailwind output */}
                <Tabs value={type} onValueChange={setType}>
                    <TabsList className="h-7 rounded-sm">
                        <TabsTrigger
                            value="css"
                            className="h-full rounded-sm text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                            CSS
                        </TabsTrigger>

                        <TabsTrigger
                            value="tailwind"
                            className="h-full rounded-sm text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                            Tailwind
                        </TabsTrigger>
                    </TabsList>
                </Tabs>
            </div>

            {/* Display the generated code */}
            <div className="flex-1 overflow-auto p-4">
                <pre className="font-mono text-xs whitespace-pre-wrap break-words">
                    {code}
                </pre>
            </div>

            {/* Copy the currently selected output */}
            <div className="mt-auto border-t border-border px-5 py-4">
                <Button
                    size="lg"
                    className="w-full text-sm"
                    onClick={() => copy(code)}>
                    {copied ? (
                        <>
                            <Check size={16} />
                            Copied!
                        </>
                    ) : (
                        <>
                            <Copy size={16} />
                            Copy to clipboard
                        </>
                    )}
                </Button>
            </div>
        </aside>
    );
};

CodeOutput.propTypes = {
    // Generated CSS output
    css: PropTypes.string.isRequired,

    // Generated Tailwind CSS output
    tailwind: PropTypes.string.isRequired,
};

export default CodeOutput;
