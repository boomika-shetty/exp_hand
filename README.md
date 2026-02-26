# ExpressiveHands 🧤

ExpressiveHands is a cutting-edge sign language translation system that bridges the communication gap between the deaf/hard-of-hearing community and the rest of the world. By combining smart glove hardware with advanced software, it translates hand gestures into real-time speech and text.

## 🚀 Features

- **Real-time Translation**: Instantly converts sign language gestures into spoken words using high-quality Text-to-Speech (TTS).
- **Interactive 3D Visualization**: A realistic 3D hand visualizer that mirrors your glove's movements in real-time.
- **Dual Modes**:
  - **Adult Mode**: Professional, clean interface for daily communication.
  - **Child Mode**: A playful, vibrant interface designed to make learning sign language fun for kids.
- **The Academy**: A dedicated learning center to practice and master various signs with real-time feedback.
- **Calibration System**: Easy-to-use tools to ensure the glove sensors are perfectly tuned to your hand.
- **SOS Emergency Feature**: Quick-access emergency alerts for safety.

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Speech**: Web Speech API (SpeechSynthesis)

## 📦 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/ExpressiveHands.git
   cd ExpressiveHands
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to `http://localhost:5173` (or the port shown in your terminal).

## 📖 How to Use

1. **Profile Setup**: On first launch, set up your profile, choose your mode (Adult/Child), and select your target language.
2. **Glove Link**: Use the "Glove Link" section to connect your hardware or use the built-in simulator to test gestures.
3. **Dashboard**: The main hub for live translation. As you perform signs, the app will speak the translation aloud.
4. **The Academy**: Visit the Academy to see the library of supported signs and practice them one by one.

## 🤟 Supported Signs

The system currently supports the following gestures:

| Sign | Description |
|------|-------------|
| **Hello** | Open palm, all fingers extended |
| **Peace** | Index and middle fingers up, others closed |
| **OK** | Thumb and index touching, others up |
| **Good Job** | Thumb up (Thumbs up), others closed |
| **Point** | Index finger up, others closed |
| **Rock On** | Index and pinky up, others closed |
| **I Love You** | Thumb, index, and pinky up |
| **Call Me** | Thumb and pinky up, others closed |

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.
