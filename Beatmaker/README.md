# Beatmaker - Interactive Drum Sequencer

A fully functional drum machine/step sequencer built with vanilla JavaScript. Create custom drum patterns using an intuitive 8-step grid interface with multiple instrument sounds and real-time tempo control.

## Preview

[Live Demo](https://beatmaker-vilatech.vercel.app) | [GitHub](https://github.com/ayandaxjr/Web-Development-Training/tree/master/Beatmaker)

## Features

- **8-Step Sequencer Grid**: Create patterns with kick, snare, and hi-hat tracks
- **Multiple Sound Options**: Choose from various drum samples for each instrument
  - Kick: Classic, 808, Heavy, Softy
  - Snare: Acoustic, 808, Vinyl
  - Hi-Hat: Acoustic, 808
- **Real-time Tempo Control**: Adjustable BPM slider (20-300 BPM)
- **Track Muting**: Mute individual tracks during playback
- **Visual Feedback**: Animated pad highlights during playback
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## Technologies Used

- HTML5
- CSS3 (Custom Properties, Flexbox, Animations)
- Vanilla JavaScript (ES6 Classes)
- Web Audio API
- Font Awesome Icons

## Technical Highlights

### Object-Oriented Architecture
```javascript
class DrumKit {
  constructor() {
    // Initialize all DOM elements and state
  }
  
  repeat() {
    // Step sequencer logic with modulo for looping
    let step = this.index % 8;
  }
  
  start() {
    // BPM-based interval timing
    const interval = (60 / this.bpm) * 1000;
  }
}
```

### Key Implementation Details
- **ES6 Class Structure**: Clean, maintainable code organization
- **Event-driven Architecture**: Responsive pad clicks and control changes
- **Dynamic Audio Loading**: Switch sounds on-the-fly without interrupting playback
- **CSS Variables**: Easy theming with color customization
- **CSS Grid Layout**: Responsive sequencer layout

## Installation

1. Clone or download the project
2. Open `index.html` in a modern web browser
3. Click pads to create patterns
4. Press Play to hear your beat

## File Structure

```
Beatmaker/
  index.html      # Main HTML structure
  style.css       # Styles with CSS variables and responsive design
  app.js          # DrumKit class and event handling
  sounds/         # Audio samples
    kick-classic.wav
    kick-808.wav
    kick-heavy.wav
    kick-softy.wav
    snare-acoustic01.wav
    snare-808.wav
    snare-vinyl02.wav
    hihat-acoustic01.wav
    hihat-808.wav
```

## How to Use

1. **Create a Pattern**: Click on any pad to activate it (highlighted color = active)
2. **Select Sounds**: Use dropdown menus to change instrument samples
3. **Start Playback**: Click the Play button to hear your pattern loop
4. **Adjust Tempo**: Drag the tempo slider to speed up or slow down
5. **Mute Tracks**: Click mute buttons to silence individual instruments

## Learning Outcomes

This project demonstrates proficiency in:
- JavaScript ES6 class-based programming
- DOM manipulation and event handling
- Audio playback with Web Audio API
- CSS custom properties and responsive design
- Building interactive music applications

## Future Enhancements

- Save/load pattern functionality
- More instrument tracks (bass, synth, etc.)
- Pattern chaining for longer sequences
- Volume controls per track
- Export patterns as audio files

---

Built as part of the 2023 Web Development Bootcamp by Dr. Angela Yu

VILATECH by Ayanda Jr Vilakazi
