# 🎨 Figma Document Processor - Web Frontend

A beautiful, modern web interface for transforming documents into stunning UI components using AI-powered processing.

## ✨ Features

- **🎯 Drag & Drop Upload** - Easy file upload with support for PDF, DOCX, TXT, and MD files
- **🤖 AI Processing** - Powered by Flowise AI for intelligent UI generation
- **🎨 Modern UI** - Beautiful, responsive design with Tailwind CSS
- **⚡ Real-time Progress** - Live updates during processing
- **📱 Mobile Friendly** - Works perfectly on all devices
- **💾 Instant Download** - Get your generated files as a ZIP package
- **👀 Live Preview** - Preview generated files before downloading

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ 
- Your Flowise API running on localhost:3000
- The enhanced `generate.js` script in the parent directory

### Installation

1. **Install Dependencies**
   ```bash
   cd web-frontend
   npm install
   ```

2. **Install Client Dependencies**
   ```bash
   cd client
   npm install
   cd ..
   ```

3. **Start the Application**
   ```bash
   npm run dev
   ```

4. **Open in Browser**
   ```
   http://localhost:5000
   ```

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start both server and client in development mode
- `npm run server` - Start only the backend server
- `npm run client` - Start only the React frontend
- `npm run build` - Build the React app for production
- `npm start` - Start the production server

### Project Structure

```
web-frontend/
├── server.js              # Express backend server
├── package.json           # Backend dependencies
├── client/                # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── App.js         # Main app component
│   │   └── index.js       # Entry point
│   └── package.json       # Frontend dependencies
└── README.md
```

## 🎯 How to Use

1. **Upload Document** - Drag & drop or click to upload your PDF, DOCX, TXT, or MD file
2. **Configure Settings** - Set your API host and chatflow ID
3. **Process** - Watch the real-time progress as AI generates your UI
4. **Preview & Download** - Preview generated files and download the complete package

## 🔧 Configuration

### API Settings

The app uses these default settings:
- **API Host**: `http://localhost:3000`
- **Chatflow ID**: `f83d82fe-d422-47fa-b344-da660a3e93c9`

You can change these in the configuration step.

### File Support

- **PDF** - Document processing
- **DOCX** - Word documents
- **TXT** - Plain text files
- **MD** - Markdown files
- **Max Size**: 50MB

## 🎨 Generated Output

Your documents are transformed into:

- **Modern HTML** - Clean, semantic markup
- **Tailwind CSS** - Beautiful, responsive styling
- **Interactive JavaScript** - Smooth animations and effects
- **Mobile-First Design** - Works on all devices
- **Glass Morphism** - Modern UI effects
- **Smooth Animations** - Professional transitions

## 🚀 Deployment

### Production Build

1. **Build the React app**
   ```bash
   cd client
   npm run build
   cd ..
   ```

2. **Start production server**
   ```bash
   npm start
   ```

### Environment Variables

Create a `.env` file:
```env
PORT=5000
NODE_ENV=production
```

## 🛡️ Security

- File upload validation
- Size limits (50MB max)
- Type restrictions (PDF, DOCX, TXT, MD only)
- Secure file handling
- CORS protection

## 📱 Mobile Support

The interface is fully responsive and works great on:
- 📱 Mobile phones
- 📱 Tablets
- 💻 Laptops
- 🖥️ Desktop computers

## 🎯 Features in Detail

### Upload Experience
- Drag & drop interface
- File type validation
- Progress indicators
- Error handling

### Processing
- Real-time progress updates
- Step-by-step visualization
- Live logs
- Error recovery

### Results
- File tree navigation
- Live preview
- Instant download
- Feature highlights

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - feel free to use this project for your own needs!

## 🆘 Support

If you encounter any issues:
1. Check the console for errors
2. Verify your Flowise API is running
3. Ensure file permissions are correct
4. Check the server logs

---

**Made with ❤️ for beautiful UI generation**
