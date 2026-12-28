"use client";

import { NodeSelector } from "@/components/node-selector";
import { Button } from "@/components/ui/button";
import { PlusIcon } from "lucide-react";
import { memo, useState } from "react";

export const AddNodeButton = memo(() => {
    const [selectorOpen, setSelectorOpen] = useState(false);

    return (
        <NodeSelector open={selectorOpen} onOpenChange={setSelectorOpen}>
            <Button
                size="icon"
                variant="outline"
                aria-label="Add node"
                className="bg-card shadow-sm"
            >
                <PlusIcon className="size-4" />
            </Button>
        </NodeSelector>
    )
});

AddNodeButton.displayName = "AddNodeButton";