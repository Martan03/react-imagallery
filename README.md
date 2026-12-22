# react-imagallery

React Imagallery is react component for displaying image gallery.

![imagallery](assets/imagallery.jpg)

## Table of Contents

<!-- mdcon-start -->
- [Getting started](#getting-started)
    - [Installation](#installation)
    - [Example](#example)
- [Features](#features)
- [Props](#props)
- [Links](#links)
<!-- mdcon-end -->

## Getting started

### Installation

Imagallery can be installed using npm (with React 16.0.0 or later):

```bash
npm i react-imagallery
```

### Example

You can see basic example of displaying images
[here](https://github.com/Martan03/react-imagallery/tree/master/example).

## Features

- Fullscreen support
- Thumbnail navigation
- Swipe & drag gestures
- Slideshow support
- Responsive design
- Customization

## Props

- `items`: (ImgGalleryItem[], required)
    - `original`: _(string, required)_: image source URL
    - `thumbnail`: _(string, required)_: image thumbnail source URL
    - `originalAlt`: _(string)_: image alt
    - `thumbnailAlt`: _(string)_: image thumbnail alt
- `selected`: _(number)_: selected item index to be displayed
- `autoPlay`: _(boolean)_: whether slideshow should play automatically
- `slideInterval`: _(number)_: interval between slides when slideshow is played
- `slideDuration`: _(number)_: slide animation duration in milliseconds
- `swipeDistance`: _(number)_: swipe distance needed for changing selected
  image
- `infinite`: _(boolean)_: whether images should create infinite loop
- `showControls`: _(boolean)_: whether to show controls
- `showThumbnails`: _(boolean)_: whether to show image thumbnails
- `showArrows`: _(boolean)_: whether to show arrows for changing selected image
- `onClose`: _(() => void)_: called when close button is clicked

## Links

- **Author:** [Martan03](https://github.com/Martan03)
- **GitHub repository:** [react-imagallery](https://github.com/Martan03/react-imagallery)
- **Author website:** [martan03.github.io](https://martan03.github.io)
