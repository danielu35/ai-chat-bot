const TypingIndicator = () => {
   return (
      <div className="flex self-start gap-1 p-3 bg-gray-300 rounded-3xl">
         <Dot />
         <Dot className="animation-delay-300ms" />
         <Dot className="animation-delay-700ms" />
      </div>
   );
};

type DotProps = {
   className?: string;
};

const Dot = ({ className }: DotProps) => (
   <div
      className={`w-2 h-2 rounded-full bg-gray-500 animate-bounce ${className}`}
   />
);

export default TypingIndicator;
