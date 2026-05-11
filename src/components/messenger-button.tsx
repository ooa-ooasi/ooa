export function MessengerButton() {
  return (
    <a
      href="https://m.me/100063756536479"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on Facebook Messenger"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full shadow-lg transition-transform hover:scale-110 active:scale-95"
      style={{ background: "linear-gradient(135deg, #0099FF 0%, #A033FF 60%, #FF5C87 100%)" }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 48 48"
        className="w-7 h-7"
        fill="white"
      >
        <path d="M24 4C13 4 4 12.5 4 23c0 5.7 2.6 10.8 6.7 14.4V44l6.4-3.5C18.9 41 21.4 41.5 24 41.5c11 0 20-8.5 20-18.5S35 4 24 4zm2 24.9l-5.1-5.4-9.9 5.4 10.9-11.6 5.2 5.4 9.8-5.4-10.9 11.6z" />
      </svg>
    </a>
  );
}
