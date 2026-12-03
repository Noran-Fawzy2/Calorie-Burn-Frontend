
export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white py-8 text-center text-xs text-gray-500">
      <p>Powered by Machine Learning</p>

      <p className="mt-2">
        © {new Date().getFullYear()} Calorie Burn. All rights reserved.
      </p>
    </footer>
  );
}
