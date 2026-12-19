# Deep Dive: Few-Shot Image Segmentation

_Published on February 20, 2025_

In this article, we present a thorough overview of few-shot image segmentation methods. We include code snippets in PyTorch, benchmark tables, and links to official implementations.

---

## 1. Introduction & Motivation

Traditional semantic segmentation requires a large dataset with pixel-wise annotations. Few-shot segmentation aims to learn to segment a new class from only a handful (e.g., 1–5) of annotated examples. This is crucial for applications where collecting extensive masks is expensive or impractical.

---

## 2. Background & Survey

Several families of approaches exist:

1. **Metric-based Methods**
   - Compute prototypes for each class and compare query features via cosine similarity.
   - _Reference:_ Shaban et al., “One-Shot Learning for Semantic Segmentation” (ECCV 2017).
2. **Optimization-based Methods**
   - Train a small network (or adapter) for each new class at test time.
   - _Reference:_ Rakelly et al., “Conditional Networks” (ICML 2018).

> “We believe that future research will focus on combining metric- and optimization-based approaches.”  
> — _K. Peng et al., CVPR 2023_

---

## 3. Code Implementation

Below is a minimal PyTorch snippet illustrating a prototypical few-shot segmenter:

```python
import torch
import torch.nn.functional as F
from torchvision.models import resnet50

class FewShotSegmenter(torch.nn.Module):
    def __init__(self, num_classes=2):
        super().__init__()
        backbone = resnet50(pretrained=True)
        self.encoder = torch.nn.Sequential(*list(backbone.children())[:-2])
        self.conv1x1 = torch.nn.Conv2d(2048, num_classes, kernel_size=1)

    def forward(self, support_imgs, support_masks, query_img):
        # Encode support images & masks → compute prototypes
        # (Implementation details omitted)
        features = self.encoder(query_img)  # B x 2048 x H x W
        logits = self.conv1x1(features)
        return F.interpolate(logits, size=query_img.shape[-2:], mode="bilinear")
```
