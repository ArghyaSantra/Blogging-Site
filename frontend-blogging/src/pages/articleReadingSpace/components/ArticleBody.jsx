export default function ArticleBody() {
  return (
    <section className="mx-auto max-w-3xl px-4 text-gray-800">
      {/* Paragraph */}
      <p className="mb-6 text-lg leading-relaxed">
        At this point… we know, most frontend developers don’t wake up thinking,
        <span className="italic">
          {" "}
          “How will I handle millions of API requests today?”
        </span>
      </p>

      {/* Quote block */}
      <blockquote className="mb-6 border-l-4 border-gray-900 pl-6 italic text-lg text-gray-700">
        We’re usually busy fixing CSS bugs, debating dark mode toggle designs,
        or wrestling with state management libraries.
      </blockquote>

      {/* Bold subheading */}
      <h3 className="mb-4 text-xl font-semibold text-gray-900">
        But then comes scale.
      </h3>

      {/* Highlighted paragraph */}
      <p className="mb-6 bg-green-100 px-2 py-1 leading-relaxed inline">
        One day your side project goes viral, or your startup lands its first
        million users, and suddenly the APIs you casually fetch data from are
        getting <strong>hammered</strong>… not by backend engineers, but through{" "}
        <em>your frontend code</em>.
      </p>

      {/* Spacer */}
      <div className="h-6" />

      {/* Emphasis line */}
      <p className="mb-6 text-lg font-semibold text-gray-900">
        👨‍💻 How you design your frontend matters just as much as how scalable the
        backend is.
      </p>

      {/* Muted explanation */}
      <p className="mb-8 text-lg text-gray-500 leading-relaxed">
        Because bad frontend API patterns = wasted requests = unnecessary server
        load = poor UX.
      </p>

      {/* Transition line */}
      <p className="text-lg text-gray-400">
        So let’s talk about how to handle{" "}
        <span className="font-medium text-gray-600">
          millions of API requests efficiently
        </span>
        …from the frontend developer’s lens.
      </p>
    </section>
  );
}
