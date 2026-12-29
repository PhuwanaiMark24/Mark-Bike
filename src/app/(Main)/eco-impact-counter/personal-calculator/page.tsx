import { BackButton } from "@/components/action/backButton";
import PersonalCalculator from "@/components/eco-compact-counter/personal-calculator";

export default function personalCalculatorPage(){
    return (
        <>
            <BackButton />
            <div className="flex flex-col gap-6 justify-center">
                <h1
                    className="mt-5 text-center text-5xl font-bold tracking-tight text-bw-neutral-0 sm:text-7xl md:text-8xl"
                    style={{
                    textShadow:
                        "0 0 8px rgba(251, 247, 15, 0.75), 0 0 22px rgba(180, 114, 74, 0.85), 0 0 48px rgba(81, 131, 76, 0.65)",
                    WebkitTextStroke: "1px rgba(25, 182, 210, 0.45)",
                    }}
                >   
                    Personal Calculator
                </h1>
                
                <PersonalCalculator />
            </div>
        
        </>
    );
}