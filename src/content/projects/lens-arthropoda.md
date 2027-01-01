---
title: LensArthropoda
summary: Upload a photo of an insect and get its species from a fine-tuned image classifier, plus AI-written insights about it.
problem: Identifying insects usually needs an expert or a field guide, which most people do not have at hand.
solution: An EfficientNet-B3 model fine-tuned with transfer learning classifies the photo and returns the top predictions with confidence scores; Gemini then adds the scientific name, habitat and facts. Served through a FastAPI backend and a Next.js frontend.
# TODO(lens-role): confirm — solo or team project?
role: Machine learning and full-stack developer — model training, inference API and web interface (final project, Machine Learning lab).
headline: Identifying Insects from a Single Photo
shortRole: ML & full-stack developer
type: development
category: Machine Learning · Web App
filters: [web, ai-ml]
year: 2026
stack: [PyTorch, EfficientNet-B3, FastAPI, Next.js, Tailwind CSS, Gemini API]
stats:
  - { value: "118", label: insect classes }
  - { value: "82.2%", label: test accuracy }
featured: true
order: 4
cover: ../../assets/projects/lens-arthropoda.webp
coverAlt: LensArthropoda naming an aphid from a photo with 91.7% confidence, next to other candidates and AI-written insights.
links:
  demo: https://lens-arthropoda-ml.vercel.app
  github: https://github.com/mhRekyy/LensArthropoda-ML

process:
  - title: Fine-tuning instead of training from scratch
    body: An ImageNet-pretrained EfficientNet-B3 (timm) was fine-tuned on an insect image dataset using a cloud GPU (Kaggle / Colab), with AdamW, a cosine-annealing learning rate and early stopping. Random crops, flips, rotations, colour jitter and perspective changes help it generalise to real-world photos.
  - title: Shipping the model without the training code
    body: The trained network was exported to TorchScript, so the FastAPI backend loads a single file and runs on CPU. Each request goes through preprocessing, inference and a top-k softmax, and the API also exposes the list of known classes and a health check.
  - title: Not letting the AI layer break the app
    body: Gemini 2.5 Flash Lite writes the scientific name, habitat and fun facts. Free-tier limits mean it sometimes returns 503 or rate-limit errors, so the backend falls back gracefully — the classifier's prediction still comes back, with a note that the insights are unavailable.
  - title: Making confidence readable
    body: The result card shows the top prediction with a confidence badge, a bar chart of the next most likely classes, and the AI insights rendered from Markdown.

results:
  - 82.2% test accuracy across 118 insect classes.
  - One upload returns the species, a confidence score for the top predictions and written insights.
  - Predictions keep working even when the AI insight service is rate-limited.

gallery:
  - src: ../../assets/projects/lens-arthropoda-insights.webp
    alt: LensArthropoda result for an aphid photo, with the taxonomy tab of the AI insights open.
    caption: The AI insights, here on the taxonomy tab.
---
