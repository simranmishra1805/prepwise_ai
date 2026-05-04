import { Leaf } from "lucide-react";

export default function Logo() {
    return (
        <div className="flex items-center gap-2 group">
            <div className="bg-primary/10 p-2 rounded-xl group-hover:bg-primary/20 transition-colors">
                <Leaf className="w-6 h-6 text-primary" />
            </div>
            <span className="font-bold text-xl tracking-tight text-foreground">
                prepwise
            </span>
        </div>
    );
}
