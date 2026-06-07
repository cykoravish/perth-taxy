"use client";
import Footer from "@/components/home/Footer";
import Link from "next/link";

const blogs = [
  {
    slug: "book-a-taxi-for-family-friendly-activities-with-perth-taxi-service",
    title: "Book a Taxi for Family-Friendly Activities with Perth Taxi Service",
    excerpt:
      "Book a Taxi for Family-Friendly Activities with Perth Taxi Service...",
    date: "October 31, 2023",
    image:
      "https://silvertaxiservicesydney.com/wp-content/uploads/2023/10/book-a-taxi-for-family-friendly-activities-with-silver-taxi-service.jpg",
    thumbnail:
      "https://silvertaxiservicesydney.com/wp-content/uploads/2023/10/book-a-taxi-for-family-friendly-activities-with-silver-taxi-service-1.jpg",
  },
];

export default function BlogsPage() {
  return (
    <>
      <main className="max-w-6xl mx-auto px-4 md:px-8 py-10">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Blogs</h1>

        <div className="flex flex-col gap-8">
          {blogs.map((blog) => (
            <article key={blog.slug}>
              {/* URL shown above image like original */}
              <Link
                href={`/blogs/${blog.slug}`}
                className="text-xs text-blue-600 hover:underline block mb-1"
              >
                {`https://perthtaxi.co/${blog.slug}/`}
              </Link>

              {/* Images row */}
              <Link href={`/blogs/${blog.slug}`} className="flex gap-0">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-3/4 object-cover"
                  style={{ maxHeight: "300px" }}
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://placehold.co/750x300/dddddd/888888?text=Blog+Image";
                  }}
                />
                <img
                  src={blog.thumbnail}
                  alt={blog.title + " thumbnail"}
                  className="w-1/4 object-cover"
                  style={{ maxHeight: "300px" }}
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://placehold.co/250x300/eeeeee/888888?text=Thumbnail";
                  }}
                />
              </Link>

              {/* Title */}
              <Link href={`/blogs/${blog.slug}`}>
                <h2 className="text-xl font-bold text-orange-500 hover:underline mt-3 mb-1">
                  {blog.title}
                </h2>
              </Link>

              <p className="text-sm text-gray-600 mb-1">{blog.excerpt}</p>

              <Link
                href={`/blogs/${blog.slug}`}
                className="text-sm text-orange-500 hover:underline"
              >
                Read More
              </Link>
              <p className="text-xs text-gray-500 mt-0.5">{blog.date}</p>
            </article>
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
}
