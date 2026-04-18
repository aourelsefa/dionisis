import { FaStar } from "react-icons/fa";

interface ReviewProps {
  rating: number;
  title: string;
  content: string;
  author: string;
  designation: string;
}

const Review: React.FC<ReviewProps> = ({
  rating = 5,
  title = "",
  content = "",
  author = "",
  designation = "",
}) => {
  return (
    <article className="flex h-full flex-col rounded-xl border border-navy-100 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-0.5" aria-label={`Αξιολόγηση ${rating} από 5 αστέρια`}>
        {[...Array(5)].map((_, i) => (
          <FaStar key={i} className={`h-4 w-4 ${i < rating ? "text-amber-500" : "text-navy-100"}`} />
        ))}
      </div>
      <h3 className="mt-4 text-lg font-semibold text-navy-900">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-600">{content}</p>
      <footer className="mt-6 border-t border-navy-100 pt-4">
        <p className="font-medium text-navy-900">{author}</p>
        <p className="text-sm text-navy-500">{designation}</p>
      </footer>
    </article>
  );
};

export default Review;
