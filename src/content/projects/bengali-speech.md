---
title: Bengali Speech Stack
tagline: Bengali text-to-speech and speech-to-text, shipped as live public products on bangla.gov.bd.
summary: Speech ML I worked on at REVE Systems, which powers two live public products, Bengali text-to-speech (read.bangla.gov.bd) and speech-to-text (voice.bangla.gov.bd). It also includes diarization, VAD, gender and age prediction, and voice biometrics.
year: '2022–24'
status: Production
category: Speech
role: ML Engineer @ REVE Systems
stack: [PyTorch, FastSpeech 2, VITS, YourTTS, NVIDIA NeMo, TitaNet-L, ONNX, TorchServe, Redis, WebSockets, Flask, Docker]
products:
  - name: Bangla Text-to-Speech
    nameLocal: লেখা থেকে কথা
    href: https://read.bangla.gov.bd/
    text: Turns Bengali text into natural speech in multiple voices. I worked mainly here, training the TTS models on the collected voice data.
  - name: Bangla Speech-to-Text
    nameLocal: কথা থেকে লেখা
    href: https://voice.bangla.gov.bd/
    text: Transcribes spoken Bengali into text. I worked on the audio side, including DSP, data cleaning and augmentation for training.
highlights:
  - { value: '2', label: 'live public products on bangla.gov.bd' }
  - { value: '3×', label: 'faster TTS inference via ONNX + async batching' }
  - { value: '93%', label: 'gender-prediction accuracy from speech' }
  - { value: '80%+', label: 'multi-party diarization accuracy' }
  - { value: '5×', label: 'faster audio processing' }
cover: { hue: 48, pattern: waves, glyph: 'অ' }
featured: true
order: 2
---

## Context

Bengali is spoken by more than 250 million people but has far fewer speech datasets and models than English. At REVE Systems I worked across the speech pipeline, from data curation to models served to web and Android users.

That work ships in two live public products:

- **[Bangla Text-to-Speech (লেখা থেকে কথা)](https://read.bangla.gov.bd/).** My main focus. I wrote the training scripts, trained the models on the collected voice recordings for multiple voices, and built the inference that serves them.
- **[Bangla Speech-to-Text (কথা থেকে লেখা)](https://voice.bangla.gov.bd/).** I contributed audio and data work: digital signal processing, data cleaning and manipulation, and augmentation of the training audio.

## What I built

- **Text-to-speech.** Wrote the training scripts, trained multiple voice models on the team's collected Bengali voice data and built the path from raw text to audio, including text normalization. A custom-trained VITS model optimized for ONNX, which doubled inference speed for cross-platform deployment. A FastSpeech 2 pipeline on TorchServe, WebSocket and Redis, 3× faster through batching. A YourTTS-based multi-speaker model that produces diverse voices from a single model.
- **Speech-to-text (ASR).** Prepared training audio with digital signal processing, cleaning, manipulation and augmentation. Also trained NVIDIA NeMo QuartzNet on Bengali datasets with beam-search decoding.
- **Speech data analysis and visualization.** Checked every collected recording for volume, duration, pitch and other audio features, and visualized the results to find and remove bad samples.
- **Speech data cleaning and preparation pipeline.** A multi-step pipeline that cleans each file, runs voice activity detection and a denoiser, and calculates the signal-to-noise ratio (SNR). It produced clean, ready-to-train audio datasets for the TTS models, with augmentation added to widen speaker and sound variety.
- **Speaker diarization.** Built on TitaNet-L embeddings; identifies speakers in multi-party conversations with 80%+ accuracy.
- **VAD and speech denoising.** VAD doubled accuracy, and Python multiprocessing made audio processing 5× faster. A denoiser cleaned the noisy audio before training.
- **Speaker profile prediction.** Gender and age estimation from speech, deployed at 93% and 74% accuracy, with data-drift monitoring.
- **Biometric authentication.** Tri-layer verification (speaker, face, fingerprint) tuned with ROC/AUC analysis.

## On GitHub

- **[Bengali TTS showcase](https://github.com/auishikpyne/bangla-tts-showcase).** A short write-up of the pipeline, the models and my part in them.
- **[Bangla TTS Corpus Analyzer](https://github.com/auishikpyne/tts-analyzer).** Code that checks whether a recording script covers Bengali sounds well.

## What I learned

Data beat architecture. Analyzing the audio, cleaning it, filtering with VAD and a denoiser, checking SNR, and deliberately curating speaker diversity and augmentation improved accuracy by 30%+, more than any model change. Measuring CER/WER and A/B testing every release kept us honest.
