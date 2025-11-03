---
title: hyperprior記事まとめ
tags:
  - ''
private: false
updated_at: ''
id: null
organization_url_name: null
slide: false
ignorePublish: false
---
# アブストラクト
2018年にICLRで発表された論文です。

現在のANNを使った画像圧縮によく用いられる方式です。
つまり、非可逆画像圧縮の方法になります。

そもそも、ニューラルネットワークで作られた画像圧縮はHEVCなどの方式には圧縮率と再構築精度において劣っていた。

Hyperprior構造を取り入れることで、画像を実際に圧縮しているarithmetic encoderでもちいる確率推定を画像ごとに設定することができるというのが本論文のキーワードになります。


# キーワード
arithmetic encoder、シャノンのエントロピー、CNN、PSNR、MS-SSIM

# はじめに
