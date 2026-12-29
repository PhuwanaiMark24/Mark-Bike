import ProgramCard from "@/components/circular-program/program-card";

export default function circularProgramPage(){
    return (
        <div className="flex flex-col gap-6 justify-center">
            <h1
                className="mt-5 text-center text-5xl font-bold tracking-tight text-bw-neutral-0 sm:text-7xl md:text-8xl"
                style={{
                textShadow:
                    "0 0 8px rgba(199, 36, 220, 0.75), 0 0 22px rgba(219, 21, 37, 0.85), 0 0 48px rgba(71, 209, 58, 0.65)",
                WebkitTextStroke: "1px rgba(246, 79, 50, 0.45)",
                }}
            >   
                Circular Program
            </h1>
            <ProgramCard/>

        </div>
    );
}