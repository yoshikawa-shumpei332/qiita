---
title: ニューラルネットワークの新しい学習方法
tags:
  - NN
  - FFA
  - classfication
private: false
updated_at: ''
id: null
organization_url_name: null
slide: false
ignorePublish: false
---
# はじめに
今現在LLM(Chat GPTやGeminiなどの技術)などでよく使われているニューラルネットワークはBP(Back Propagation)という技術で学習されています。

まず、ニューラルネットワークは、情報が入力されてから、色々な数式で変形され、出力されます。
その出力結果と正解データを比較してどうやったら正解データに結びつくのかを出力結果から入力側の数式に向かってパラメータを更新することをBPと言います。

今回紹介するこちらの論文では、このBPの学習方法は、人間の脳とは違う形式で学習されているということで、より人間の脳と近い学習法で学習できないかということを提案しています。

[The Forward-Forward Algorithm: Some Preliminary Investigations](https://arxiv.org/pdf/2212.13345)

このGeoffrey Hinton氏はDeep Learningを世に広めた偉大な先生らしいです(自分調べなので、この辺りはよくわかってないです。こういう歴史も今後知っていきたいですね)

# なぜBPからFFAを研究するに至ったか
FFAを発明した経緯には大きく2つの動機があります
1. 現代流行っているBP(Back Propagation)は、脳構造とは根本的に異なっている点
2. BP法には計算コスト、メモリ、電力的問題

BP法は、生物の脳構造とは異なっています。より生物的な脳構造に寄せて低電力で動作する新しいAIを開発する事です

## BPは、脳構造とどう異なっているのか
今判明している脳内の構造は、出力から戻って、ニューロンの構成を全て変更するようにはなっていないと考えられています。
また、今のBPは、学習と推論が完全に別フェーズとして学習されています。
しかし、脳はそういった行動をしていません。脳は常に入力から出力から情報を送り、少しずつパラメータを変更すると考えています。


## メモリ、電力的問題

BPは、性能面は今や人類を超えていると思います(個人的考え)。
しかし、これらを学習するには、パラメータを更新するためにメモリに保存しておく必要があります。

現在メモリー不足の社会問題になる程メモリの枯渇が問題となっています。
現在のNN(特にAttention)は大きなモデルになればなるほど性能が上がると考えられています。
たった数年でその規模感は想像する事ができなかった領域まで増えています。

脳内はもっと省エネで学習されているという考え方です。
今回は、取り上げられていませんが、SNN(Spiking Neural Network)なども似たような仮説から考えられています。

# FFA(Forward Forward Algorithm)とは

BPと異なる点
1. 画像だけを見てクラス分類ではなく、画像と候補となる情報を見て分類
2. ポジディブデータとネガティブデータで学習(Contrastive Learnigのような学習法)
3. 全層更新ではなく、1層ごと更新

まず、FFAは、BP法とは異なり画像から直接クラスを推論をする方法ではありません。
画像と分類される候補からこの画像がどれに当たるかを推論する方式です。
MNISTをLinearを使ったこの方法は、最初の10pixelをラベル情報の置き場として変換しました。

one hotで変更しています。例えば、「3」が正解データだとすると、[0,0,1,0・・・・・,0]のように画像左上にラベルを追加しています。

この状態で、入力画像をFlattenしてLinearに入力します。
これが、学習、推論時に役に立ちます。

FFAでは、BP法とは異なり、推論時に10種類のデータをクラス分けするには、1枚につき10回入力する必要があります。
「3」と書かれているデータに対して、10種類全てのラベル付けされたデータを入れる必要があります。

```
[1,0,0,0・・・0]
[0,1,0,0・・・0]
[0,0,1,0・・・0]
・
・
・
[0,0,0,0・・・1]
```

入れた中でよく反応したものを正解データとして出力します。
つまり、学習時に、正解データとしてラベルがついた画像をポジティブ、間違ったラベルがついたものをネガティブデータとしていわゆるContrastive Learningのように近づけたり、離したりして学習させます。
これを、FFAではGoodnessという指標で学習させます。

Goodnessとは、ある層におけるニューロンの活動ベクトルを $\mathbf{y} = (y_1, y_2, \dots, y_N)$ とすると、その層の Goodness $G$ は「ニューロン活動の二乗和」として定義されます。

$$
G(\mathbf{y}) = \sum_{j=1}^{N} y_j^2
$$

この$G(y)$に関して、閾値$\theta$が超えるかどうかを判断します。

$$
p(\text{positive}) = \sigma\left( \sum_{j=1}^{N} y_j^2 - \theta \right)
$$

これを展開すると以下のようになります。

$$
p(\text{positive}) = \frac{1}{1 + e^{-\left(\sum_{j=1}^{N} y_j^2 - \theta\right)}}
$$

これをポジティブとネガティブで以下のようになるように学習します。
* **Positive データ（正解）の場合:** $G(\mathbf{y}) > \theta$ となるように学習（確率を $1$ に近づけます）
* **Negative データ（偽物）の場合:** $G(\mathbf{y}) < \theta$ となるように学習（確率を $0$ に近づけます）

※ $\theta$ は通常、その層のニューロン数 $N$ と同程度の値に設定されます。


BPでは、誤差から誤差逆伝播法を用いて、全てのパラメータを更新していきます。これを、1層ごとにGodnessをとって、パラメータを更新していきます。

つまり、BPのクラス分類のように学習するのではなく、画像と付属されているラベルがポジティブかどうかを判断するように学習しています。

# 試してみました
## 実装

Pytrochを用いて実装してみました。

```python
import torch
import torch.nn as nn
import torch.optim as optim
from torchvision import datasets, transforms
from torch.utils.data import DataLoader

# --- 1. 設定とデータ準備 ---
torch.manual_seed(42)
# DEVICE = torch.device("cuda" if torch.cuda.is_available() else "cpu")
def get_device():
    if torch.cuda.is_available():
        return torch.device("cuda")
    elif torch.backends.mps.is_available():
        return torch.device("mps") 
    else:
        return torch.device("cpu")

DEVICE = get_device()
print(DEVICE)
def get_mnist_loaders(batch_size=1000):
    """
    Torchの学習と同様にMNISTのデータをDataLoaderに渡す
    """
    transform = transforms.Compose([
        transforms.ToTensor(),
        transforms.Normalize((0.1307,), (0.3081,)),
        transforms.Lambda(lambda x: torch.flatten(x))
    ])
    train_loader = DataLoader(datasets.MNIST('./data', train=True, download=True, transform=transform), batch_size=batch_size, shuffle=True)
    test_loader = DataLoader(datasets.MNIST('./data', train=False, download=True, transform=transform), batch_size=batch_size, shuffle=False)
    return train_loader, test_loader

def overlay_y_on_x(x, y):
    """flattenされた画像の最初の10個をラベルに置き換える"""
    x_ = x.clone()
    x_[:, :10] *= 0.0 
    x_[range(x.shape[0]), y] = x.max() 
    return x_

# --- 2. FFAレイヤー (特徴抽出器) ---
class FFLinear(nn.Linear):
    def __init__(self, in_features, out_features):
        super().__init__(in_features, out_features)
        self.act = nn.ReLU()
        self.norm = nn.LayerNorm(out_features)
        self.opt = optim.Adam(self.parameters(), lr=0.0001, weight_decay=1e-4)
        self.threshold = 2.0

    def forward(self, x):
        # 順方向計算 (正規化 + 線形 + ReLU)
        # Goodnessの計算をしっかり行えるために正規化
        x_norm = x / (x.norm(2, 1, keepdim=True) + 1e-4)
        return self.act(self.norm(super().forward(x_norm)))

    def train_layer(self, x_pos, x_neg):
        
        g_pos = self.forward(x_pos).pow(2).mean(1)
        g_neg = self.forward(x_neg).pow(2).mean(1)
        
        loss = torch.log(1 + torch.exp(torch.cat([
            -g_pos + self.threshold,
            g_neg - self.threshold
        ]))).mean()

        self.opt.zero_grad()
        loss.backward()
        self.opt.step()
        # detachをつけることで、BPから外す
        return self.forward(x_pos).detach(), self.forward(x_neg).detach(), loss

# --- 3. ネットワーク全体 (Pure FFA) ---
class FFNetPure(nn.Module):
    def __init__(self, dims):
        super().__init__()
        self.ffa_layers = nn.ModuleList([])

        for d in range(len(dims) - 1):
            self.ffa_layers.append(FFLinear(dims[d], dims[d+1]))
        
    def train_epoch(self, train_loader):
        """
        全層をFFA(Goodnessの最大化/最小化)のみで学習させる
        """

        print("Start Pure FFA Training...")

        average_loss = 0
        loss = 0
        for idx, (x, y) in enumerate(train_loader):
            x, y = x.to(DEVICE), y.to(DEVICE)
            
            # --- Positive Data (正解ラベル埋め込み) ---
            x_pos = overlay_y_on_x(x, y)
            
            # --- Negative Data (ランダムな不正解ラベル埋め込み) ---
            y_rnd = y.clone()
            for i in range(len(y)):
                # 正解以外のラベルをランダムに選ぶ
                possible = list(range(10))
                possible.remove(y[i].item())
                y_rnd[i] = possible[torch.randint(0, 9, (1,)).item()]
            x_neg = overlay_y_on_x(x, y_rnd)
            
            # --- 層ごとの学習 (Forward-Forward) ---
            # 前の層の出力を次の層の入力にする
            h_pos, h_neg = x_pos, x_neg
            
            for layer in self.ffa_layers:
                # 各層の中で重み更新(Optimizer.step)まで完結している想定
                h_pos, h_neg, losses = layer.train_layer(h_pos, h_neg)
                loss += losses.item()
        average_loss = loss / (idx + 1)
        print(f"loss :{average_loss}")

    def predict(self, test_loader):
        """
        推論フェーズ:
        1つの画像に対して0~9のラベルを埋め込んでみて、
        ネットワーク全体のGoodnessが最大になるラベルを予測値とする
        """
        print("Start Prediction (Goodness Evaluation)...")
        self.eval() # 評価モード
        
        all_preds = []
        all_targets = []
        
        with torch.no_grad():
            for x, y in test_loader:
                x = x.to(DEVICE)
                batch_size = x.shape[0]
                
                # バッチ内の各画像についてループ
                batch_preds = []
                for i in range(batch_size):
                    img = x[i] # [784]
                    
                    max_goodness = -float('inf')
                    best_label = -1
                    
                    # 0から9までのラベルを順番に試す (推論時のコストは高い)
                    for label_candidate in range(10):
                        # 候補ラベルを作成
                        y_cand = torch.tensor([label_candidate]).to(DEVICE)
                        
                        # 画像に候補ラベルを埋め込む (入力次元をバッチ用に合わせる [1, 784])
                        img_input = img.unsqueeze(0)
                        x_cand = overlay_y_on_x(img_input, y_cand)
                        
                        # ネットワークに通して Goodness (活動の二乗和) を計算
                        total_goodness = 0
                        h = x_cand
                        for layer in self.ffa_layers:
                            h = layer(h) # 順伝播
                            total_goodness += h.pow(2).sum().item() # 二乗和を加算
                        
                        # 最大Goodnessを更新
                        if total_goodness > max_goodness:
                            max_goodness = total_goodness
                            best_label = label_candidate
                    
                    batch_preds.append(best_label)
                
                all_preds.extend(batch_preds)
                all_targets.extend(y.tolist())
                
        # 精度計算
        correct = sum([p == t for p, t in zip(all_preds, all_targets)])
        acc = 100.0 * correct / len(all_targets)
        print(f"Prediction Accuracy: {acc:.2f}%")
        
        return all_preds

# --- 4. 実行 ---
if __name__ == "__main__":
    train_loader, test_loader = get_mnist_loaders(batch_size=1000)
    
    # 784 -> 500 -> 500 -> [Classifier] -> 10
    net = FFNetPure([784, 500, 500, 10]).to(DEVICE)
    for _ in range(20):
        # 1. FFAで学習 
        net.train()
        net.train_epoch(train_loader)
        # 評価
        preds = net.predict(test_loader)
                
                
                
```

## 結果
3層のLinearで、Accuracyが84.39%でした

## 考察

なんといっても推論にものすごい時間がかかりました。学習時間はそれほど時間がかかる印象はなかったですが、推論は10倍時間がかかるのがストレスでした。
論文に記載されている通り、精度は、BPに劣るけれども使えないとは言えないほどの感じでした。
しかし、現状分類しかできないというのも使用が限られてしまいますね…

論文にも挙げられていましたが、時系列データに現状うまく適用できていません。しかし、うまく適用する事ができるようになれば自然言語処理がローカルでも学習する事ができるようになるというのは一気に流行るきっかけになりそうですね！

今のBP法に最適化されたGPUが使える環境では、利点を活かす事ができないというのが現状です。ハードウェアが限定された条件の時に発揮されるでしょう。

# 最後に
このラベルの振り方では、CNNに適用できないという問題があります。
別の論文で解決法を提案されているので、今度実装して記事にしたいと思います。

この度は最後まで見ていただきありがとうございました。次回も読んでいただけると嬉しいです。

間違っている点やわかりにくい点など議論したいでもなんでもコメントしていただけると嬉しいです。