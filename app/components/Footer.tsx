export default function Footer() {
  return (
    <footer className="bg-gray-100 text-center py-5">
      <p className="text-sm text-gray-600">
        &copy; {new Date().getFullYear()} FBT Saudia. All rights reserved.
      </p>
<div className="mt-2">
        <a
          href="https://www.facebook.com/fbtsaudia"
            target="_blank"
            className="text-gray-600 hover:text-gray-800 transition-colors duration-300"
            rel="noopener noreferrer"
            ></a>
</div>

    </footer>
  );
}