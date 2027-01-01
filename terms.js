window.TERM_BANK = window.TERM_BANK || {};

window.TERM_BANK["情報セキュリティ全般"] = [
  {"term":"情報セキュリティ3要素","meaning":"情報の機密性・完全性・可用性を維持すること","aliases": ["Information Security"
    ],"distractors": ["機密性","完全性","可用性"
    ]
  },
  {"term":"機密性","meaning":"許可された利用者だけが情報にアクセスできる性質。","aliases": ["Confidentiality"
    ],"distractors": ["完全性","可用性","真正性"
    ]
  },
  {"term":"完全性","meaning":"情報が正確で不正に改ざんされていない性質。","aliases": ["Integrity"
    ],"distractors": ["機密性","可用性","真正性"
    ]
  },
  {"term":"可用性","meaning":"必要な時にシステムや情報を利用できる性質。","aliases": ["Availability"
    ],"distractors": ["機密性","完全性","真正性"
    ]
  },
  {"term":"真正性","meaning":"利用者やデータが主張どおり本物であると証明できる性質。","aliases": ["Authenticity"
    ],"distractors": ["機密性","完全性","可用性"
    ]
  },
  {"term":"責任追跡性","meaning":"操作や行為を実施した主体を後から追跡・特定できる性質。","aliases": ["Accountability"
    ],"distractors": ["否認防止","信頼性","多層防御"
    ]
  },
  {"term":"否認防止","meaning":"行った行為や取引を後から否定できないよう証拠を残す性質。","aliases": ["Non-repudiation"
    ],"distractors": ["責任追跡性","信頼性","多層防御"
    ]
  },
  {"term":"信頼性","meaning":"システムが所定の機能を安定して実行できる性質","aliases": ["Reliability"
    ],"distractors": ["責任追跡性","否認防止","多層防御"
    ]
  },
  {"term":"多層防御","meaning":"異なる複数の防御策を組み合わせて侵害を防ぐ考え方","aliases": ["Defense in Depth"
    ],"distractors": ["セキュリティバイデザイン","プライバシーバイデザイン","情報資産"
    ]
  },
  {"term":"セキュリティバイデザイン","meaning":"企画・設計段階からセキュリティ対策を組み込む考え方","aliases": ["Security by Design"
    ],"distractors": ["多層防御","プライバシーバイデザイン","情報資産"
    ]
  },
  {"term":"プライバシーバイデザイン","meaning":"設計段階から個人情報保護を組み込む考え方","aliases": ["Privacy by Design"
    ],"distractors": ["多層防御","セキュリティバイデザイン","情報資産"
    ]
  },
  {"term":"情報資産","meaning":"組織が価値を認め保護対象とする情報や関連資源","aliases": ["Information Asset"
    ],"distractors": ["脅威","脆弱性","サイバー攻撃"
    ]
  },
  {"term":"脅威","meaning":"情報資産に損害を与える潜在的な要因・攻撃。","aliases": ["Threat"
    ],"distractors": ["情報資産","脆弱性","サイバー攻撃"
    ]
  },
  {"term":"脆弱性","meaning":"脅威に悪用され得るシステムや運用の欠陥・弱点。","aliases": ["Vulnerability"
    ],"distractors": ["情報資産","脅威","サイバー攻撃"
    ]
  },
  {"term":"サイバー攻撃","meaning":"ネットワーク経由でシステムや情報に損害を与える攻撃","aliases": ["Cyber Attack"
    ],"distractors": ["情報資産","脅威","脆弱性"
    ]
  },
  {"term":"事故","meaning":"予期せず発生し情報資産に損害を与える事象","aliases": ["Accident"
    ],"distractors": ["災害","故障","破壊"
    ]
  },
  {"term":"災害","meaning":"地震や火災などにより情報資産に損害を与える自然・人為事象","aliases": ["Disaster"
    ],"distractors": ["事故","故障","破壊"
    ]
  },
  {"term":"故障","meaning":"機器や部品が正常な機能を失うこと","aliases": ["Failure"
    ],"distractors": ["事故","災害","破壊"
    ]
  },
  {"term":"破壊","meaning":"故意や過失により機器やデータを損壊させること","aliases": ["Destruction"
    ],"distractors": ["事故","災害","盗難"
    ]
  },
  {"term":"盗難","meaning":"機器や記憶媒体などを不正に持ち去られること","aliases": ["Theft"
    ],"distractors": ["事故","故障","破壊"
    ]
  },
  {"term":"侵入","meaning":"許可なく施設やネットワーク内部へ入り込む行為","aliases": ["Intrusion"
    ],"distractors": ["不正アクセス","盗聴","なりすまし"
    ]
  },
  {"term":"不正アクセス","meaning":"正規の権限を持たずにシステムやデータへアクセスする行為","aliases": ["Unauthorized Access"
    ],"distractors": ["侵入","盗聴","改ざん"
    ]
  },
  {"term":"盗聴","meaning":"通信内容や会話などを第三者がひそかに傍受する行為","aliases": ["Eavesdropping"
    ],"distractors": ["なりすまし","改ざん","盗み見"
    ]
  },
  {"term":"なりすまし","meaning":"他人のIDや身分を偽ってシステムなどを利用する行為","aliases": ["Spoofing"
    ],"distractors": ["不正アクセス","盗聴","改ざん"
    ]
  },
  {"term":"改ざん","meaning":"データやWebサイトの内容を許可なく書き換える行為","aliases": ["Tampering"
    ],"distractors": ["盗聴","なりすまし","破損"
    ]
  },
  {"term":"エラー","meaning":"処理の誤りや想定外の入力などにより生じる不具合や異常","aliases": ["Error"
    ],"distractors": ["誤操作","誤謬","過失"
    ]
  },
  {"term":"クラッキング","meaning":"悪意をもってシステムに侵入し破壊や窃取を行う行為","aliases": ["Cracking"
    ],"distractors": ["不正アクセス","ビジネスメール詐欺","ソーシャルエンジニアリング"
    ]
  },
  {"term":"ビジネスメール詐欺","meaning":"取引先や経営者を装ったメールで送金などを誘導する詐欺","aliases": ["BEC"
    ],"distractors": ["ソーシャルエンジニアリング","なりすまし","クラッキング"
    ]
  },
  {"term":"誤操作","meaning":"利用者が操作手順を誤り意図しない結果を引き起こすこと","aliases": ["Misoperation"
    ],"distractors": ["アクセス権の誤設定","紛失","過失"
    ]
  },
  {"term":"権限誤設定","meaning":"閲覧や編集の権限を誤って広く設定してしまう不備","aliases": ["Access Permission Misconfiguration"
    ],"distractors": ["誤操作","不正利用","情報漏えい"
    ]
  },
  {"term":"紛失","meaning":"機器や書類などの所在が分からなくなること","aliases": ["Loss"
    ],"distractors": ["破損","盗み見","情報漏えい"
    ]
  },
  {"term":"破損","meaning":"物理的な衝撃などにより機器や媒体が壊れること","aliases": ["Damage"
    ],"distractors": ["紛失","エラー","誤操作"
    ]
  },
  {"term":"盗み見","meaning":"画面や書類を背後などから覗き見て情報を得る行為","aliases": ["Shoulder Surfing"
    ],"distractors": ["盗聴","ソーシャルエンジニアリング","情報漏えい"
    ]
  },
  {"term":"不正利用","meaning":"許可された目的や範囲を超えて情報やシステムを使う行為","aliases": ["Unauthorized Use"
    ],"distractors": ["不正アクセス","内部不正","情報漏えい"
    ]
  },
  {"term":"ソーシャルエンジニアリング","meaning":"人の心理や行動の隙を利用して秘密情報を得る手法","aliases": ["Social Engineering"
    ],"distractors": ["ビジネスメール詐欺","盗み見","なりすまし"
    ]
  },
  {"term":"情報漏えい","meaning":"保護すべき情報が外部の第三者に知られてしまうこと","aliases": ["Information Leakage"
    ],"distractors": ["紛失","不正利用","アクセス権の誤設定"
    ]
  },
  {"term":"故意","meaning":"結果の発生を認識しながらあえて行為に及ぶ心理状態","aliases": ["Intent"
    ],"distractors": ["過失","誤謬","内部不正"
    ]
  },
  {"term":"過失","meaning":"不注意により結果の発生を防げなかった状態","aliases": ["Negligence"
    ],"distractors": ["故意","誤謬","誤操作"
    ]
  },
  {"term":"誤謬","meaning":"認識や判断の誤りによって生じる間違い","aliases": ["Mistake"
    ],"distractors": ["故意","過失","エラー"
    ]
  },
  {"term":"内部不正","meaning":"組織の従業員や関係者による情報の窃取や不正持ち出しなどの行為","aliases": ["Insider Threat"
    ],"distractors": ["不正利用","故意","情報漏えい"
    ]
  },
  {"term":"妨害行為","meaning":"業務やシステムの正常な稼働を故意に阻害する行為","aliases": ["Sabotage"
    ],"distractors": ["SNSの悪用","踏み台","迷惑メール"
    ]
  },
  {"term":"SNSの悪用","meaning":"ソーシャルメディアを利用して詐欺や情報窃取・風評被害などを引き起こす行為","aliases": ["SNS Abuse"
    ],"distractors": ["妨害行為","踏み台","迷惑メール"
    ]
  },
  {"term":"踏み台","meaning":"第三者へのサイバー攻撃の中継地点として悪用されるコンピュータ","aliases": ["Stepping Stone"
    ],"distractors": ["ボット","ボットネット","C&Cサーバ"
    ]
  },
  {"term":"迷惑メール","meaning":"受信者の同意なく一方的に送られる広告や詐欺などの不快なメール","aliases": ["スパムメール"
    ],"distractors": ["SNSの悪用","踏み台","AIに対する脅威"
    ]
  },
  {"term":"AIシステム脅威","meaning":"学習データの汚染や誤作動誘導などAIシステムを標的にした攻撃やリスク","aliases": ["Threats to AI"
    ],"distractors": ["妨害行為","SNSの悪用","迷惑メール"
    ]
  },
  {"term":"コンピュータウイルス","meaning":"他のファイルに寄生し、宿主を介して自己増殖する不正プログラム。","aliases": ["Computer Virus"
    ],"distractors": ["マクロウイルス","ワーム","トロイの木馬"
    ]
  },
  {"term":"マクロウイルス","meaning":"表計算や文書作成ソフトのマクロ機能を悪用して感染・増殖するウイルス","aliases": ["Macro Virus"
    ],"distractors": ["コンピュータウイルス","ワーム","ファイルレスマルウェア"
    ]
  },
  {"term":"ワーム","meaning":"他のファイルに寄生せず、単独でネットワーク等を介して自己増殖するマルウェア。","aliases": ["Worm"
    ],"distractors": ["コンピュータウイルス","トロイの木馬","ボット"
    ]
  },
  {"term":"ボット","meaning":"攻撃者からの指令を受けて遠隔操作される不正プログラム","aliases": ["Bot"
    ],"distractors": ["ボットネット","RAT","C&Cサーバ"
    ]
  },
  {"term":"ボットネット","meaning":"ボットに感染し攻撃者の制御下に置かれた多数の端末のネットワーク","aliases": ["Botnet"
    ],"distractors": ["ボット","C&Cサーバ","踏み台"
    ]
  },
  {"term":"RAT","meaning":"感染した端末を外部から密かに遠隔操作するための不正ツール","aliases": ["Remote Access Trojan"
    ],"distractors": ["トロイの木馬","バックドア","ボット"
    ]
  },
  {"term":"C&Cサーバ","meaning":"ボットなどに感染した端末へ攻撃指令を送信する司令塔サーバ","aliases": ["Command and Control Server"
    ],"distractors": ["ボット","ボットネット","踏み台"
    ]
  },
  {"term":"トロイの木馬","meaning":"有用なソフトを装い利用者に実行させ、不正活動を行うマルウェア。","aliases": ["Trojan Horse"
    ],"distractors": ["コンピュータウイルス","ワーム","スパイウェア"
    ]
  },
  {"term":"スパイウェア","meaning":"利用者の個人情報や操作履歴をひそかに収集し外部へ送信するソフト","aliases": ["Spyware"
    ],"distractors": ["キーロガー","トロイの木馬","ランサムウェア"
    ]
  },
  {"term":"ランサムウェア","meaning":"端末やデータを暗号化するなどして使用不能にし復元と引換えに身代金を要求するマルウェア","aliases": ["Ransomware"
    ],"distractors": ["スパイウェア","トロイの木馬","ルートキット"
    ]
  },
  {"term":"キーロガー","meaning":"キーボードの入力内容を記録してパスワードなどを盗み取るプログラム","aliases": ["Keylogger"
    ],"distractors": ["スパイウェア","ルートキット","バックドア"
    ]
  },
  {"term":"ルートキット","meaning":"不正侵入の痕跡を隠蔽し管理者権限などを維持するためのツール群","aliases": ["Rootkit"
    ],"distractors": ["バックドア","RAT","キーロガー"
    ]
  },
  {"term":"バックドア","meaning":"正規の認証手順を迂回して攻撃者が再侵入できるように仕掛ける裏口","aliases": ["Backdoor"
    ],"distractors": ["ルートキット","RAT","ファイルレスマルウェア"
    ]
  },
  {"term":"ファイルレスマルウェア","meaning":"ディスクにファイルを保存せずメモリ上や正規ツール上で動作するマルウェア","aliases": ["Fileless Malware"
    ],"distractors": ["マクロウイルス","ルートキット","バックドア"
    ]
  },
  {"term":"バグ","meaning":"プログラムの設計や実装の誤りによって生じる欠陥や不具合","aliases": ["Bug"
    ],"distractors": ["ルートキット","ファイルレスマルウェア","エラー"
    ]
  },
  {"term":"セキュリティホール","meaning":"ソフトウェアの設計ミスやバグなどによるセキュリティ上の欠陥","aliases": ["Security Hole"
    ],"distractors": ["人的脆弱性","内部統制の不備","シャドーIT"
    ]
  },
  {"term":"人的脆弱性","meaning":"従業員の知識不足や不注意など人間に起因するセキュリティ上の弱点","aliases": ["Human Vulnerability"
    ],"distractors": ["セキュリティホール","内部統制の不備","シャドーIT"
    ]
  },
  {"term":"内部統制の不備","meaning":"業務のチェック体制や権限管理の仕組みが十分に機能していない状態","aliases": ["Internal Control Deficiency"
    ],"distractors": ["セキュリティホール","人的脆弱性","シャドーIT"
    ]
  },
  {"term":"シャドーIT","meaning":"組織の許可なく従業員が業務に利用するIT機器やクラウドサービス","aliases": ["Shadow IT"
    ],"distractors": ["セキュリティホール","人的脆弱性","内部統制の不備"
    ]
  },
  {"term":"不正のトライアングル","meaning":"動機・機会・正当化の3要素がそろうと不正が発生するという理論","aliases": ["Fraud Triangle"
    ],"distractors": ["状況的犯罪予防","割れ窓理論","防犯環境設計"
    ]
  },
  {"term":"状況的犯罪予防","meaning":"犯罪が起きやすい環境や機会を減らして犯罪を抑止するアプローチ","aliases": ["Situational Crime Prevention"
    ],"distractors": ["不正のトライアングル","割れ窓理論","防犯環境設計"
    ]
  },
  {"term":"割れ窓理論","meaning":"軽微な違反や乱れを放置すると重大な犯罪につながるという理論","aliases": ["Broken Windows Theory"
    ],"distractors": ["不正のトライアングル","状況的犯罪予防","防犯環境設計"
    ]
  },
  {"term":"防犯環境設計","meaning":"見通しの確保やアクセス制御など物理的環境の工夫で犯罪を防ぐ手法","aliases": ["CPTED"
    ],"distractors": ["不正のトライアングル","状況的犯罪予防","割れ窓理論"
    ]
  },
  {"term":"スクリプトキディ","meaning":"高度な技術を持たず他人が作成した攻撃ツールを悪用する攻撃者","aliases": ["Script Kiddie"
    ],"distractors": ["ボットハーダー","内部犯","愉快犯"
    ]
  },
  {"term":"ボットハーダー","meaning":"多数のボット感染端末を遠隔操作してサイバー攻撃を行う攻撃者","aliases": ["Bot Herder"
    ],"distractors": ["スクリプトキディ","内部犯","愉快犯"
    ]
  },
  {"term":"内部犯","meaning":"組織の従業員や元社員など内部の立場を利用して不正を行う者","aliases": ["Insider"
    ],"distractors": ["スクリプトキディ","ボットハーダー","愉快犯"
    ]
  },
  {"term":"愉快犯","meaning":"金銭目的ではなく自己顕示や世間を騒がせる楽しみのために攻撃を行う者","aliases": ["Thrill Seeker"
    ],"distractors": ["詐欺犯","故意犯","内部犯"
    ]
  },
  {"term":"詐欺犯","meaning":"人を欺いて金銭や機密情報をだまし取ることを目的とする犯罪者","aliases": ["Fraudster"
    ],"distractors": ["愉快犯","故意犯","スクリプトキディ"
    ]
  },
  {"term":"故意犯","meaning":"違法行為であることを認識した上で意図的に犯罪を実行する者","aliases": ["Intentional Offender"
    ],"distractors": ["愉快犯","詐欺犯","内部犯"
    ]
  },
  {"term":"ダークウェブ","meaning":"専用ソフトなどを介して匿名でアクセスする特殊なWeb領域","aliases": ["Dark Web"
    ],"distractors": ["リークサイト","二重脅迫","金銭奪取"
    ]
  },
  {"term":"二重脅迫","meaning":"データの暗号化に加えて盗んだ情報の公開を盾に身代金を要求する手口","aliases": ["Double Extortion"
    ],"distractors": ["金銭奪取","リークサイト","ダークウェブ"
    ]
  },
  {"term":"金銭奪取","meaning":"不正送金や身代金要求などにより金銭を不正に獲得する攻撃目的","aliases": ["Financial Theft"
    ],"distractors": ["二重脅迫","ハクティビズム","サイバーテロリズム"
    ]
  },
  {"term":"ハクティビズム","meaning":"政治的・社会的な主張を実現する手段としてサイバー攻撃を行う活動","aliases": ["Hacktivism"
    ],"distractors": ["サイバーテロリズム","金銭奪取","リークサイト"
    ]
  },
  {"term":"サイバーテロリズム","meaning":"重要インフラなどをサイバー攻撃し社会に恐怖や混乱をもたらす行為","aliases": ["Cyberterrorism"
    ],"distractors": ["ハクティビズム","金銭奪取","二重脅迫"
    ]
  },
  {"term":"リークサイト","meaning":"攻撃者が窃取した機密情報や被害組織名を公開するWebサイト","aliases": ["Leak Site"
    ],"distractors": ["ダークウェブ","二重脅迫","サイバーキルチェーン"
    ]
  },
  {"term":"サイバーキルチェーン","meaning":"偵察から目的遂行までサイバー攻撃の段階をモデル化したフレームワーク","aliases": ["Cyber Kill Chain"
    ],"distractors": ["ダークウェブ","リークサイト","二重脅迫"
    ]
  },
  {"term":"辞書攻撃","meaning":"辞書にある単語や文字列パターンを優先して試す解読法。","aliases": ["Dictionary Attack"
    ],"distractors": ["総当たり攻撃","リバースブルートフォース攻撃","パスワードリスト攻撃"
    ]
  },
  {"term":"総当たり攻撃","meaning":"可能なすべての文字列の組み合わせを片っ端から試す解読法。","aliases": ["ブルートフォース攻撃"
    ],"distractors": ["辞書攻撃","リバースブルートフォース攻撃","パスワードリスト攻撃"
    ]
  },
  {"term":"リバースブルートフォース攻撃","meaning":"パスワードを固定し、多数のIDに対してログインを試みる攻撃。","aliases": ["Reverse Brute Force Attack"
    ],"distractors": ["辞書攻撃","総当たり攻撃","パスワードリスト攻撃"
    ]
  },
  {"term":"パスワードリスト攻撃","meaning":"他サイトから流出したIDとパスワードの組み合わせを使い回して不正ログインを試みる攻撃。","aliases": ["クレデンシャルスタッフィング"
    ],"distractors": ["辞書攻撃","総当たり攻撃","リバースブルートフォース攻撃"
    ]
  },
  {"term":"クロスサイトスクリプティング","meaning":"Webページに悪意あるスクリプトを混入させ、閲覧者のブラウザ上で実行させる攻撃。","aliases": ["XSS"
    ],"distractors": ["クロスサイトリクエストフォージェリ","クリックジャッキング","SQLインジェクション"
    ]
  },
  {"term":"クロスサイトリクエストフォージェリ","meaning":"ログイン中の利用者に不正なリクエストを送信させ、意図しない操作を実行させる攻撃。","aliases": ["CSRF"
    ],"distractors": ["クロスサイトスクリプティング","クリックジャッキング","SQLインジェクション"
    ]
  },
  {"term":"クリックジャッキング","meaning":"透明なボタンなどを重ねて配置し利用者に意図しないクリック操作をさせる攻撃","aliases": ["Clickjacking"
    ],"distractors": ["クロスサイトスクリプティング","クロスサイトリクエストフォージェリ","ドライブバイダウンロード"
    ]
  },
  {"term":"ドライブバイダウンロード","meaning":"Webサイトを閲覧しただけで利用者が気づかないうちにマルウェアをダウンロードさせる攻撃","aliases": ["Drive-by Download"
    ],"distractors": ["クリックジャッキング","クロスサイトスクリプティング","SQLインジェクション"
    ]
  },
  {"term":"SQLインジェクション","meaning":"入力欄に不正なSQL文を混入させデータベースを不正に操作・情報窃取する攻撃","aliases": ["SQL Injection"
    ],"distractors": ["OSコマンドインジェクション","ディレクトリトラバーサル","バッファオーバーフロー"
    ]
  },
  {"term":"OSコマンドインジェクション","meaning":"Webアプリの入力欄にOSのコマンドを紛れ込ませサーバ上で不正に実行させる攻撃","aliases": ["OS Command Injection"
    ],"distractors": ["SQLインジェクション","ディレクトリトラバーサル","バッファオーバーフロー"
    ]
  },
  {"term":"ディレクトリトラバーサル","meaning":"ファイルパス指定を悪用して公開範囲外のディレクトリにある重要ファイルへアクセスする攻撃","aliases": ["Path Traversal"
    ],"distractors": ["SQLインジェクション","OSコマンドインジェクション","バッファオーバーフロー"
    ]
  },
  {"term":"バッファオーバーフロー","meaning":"メモリ領域の上限を超えるデータを送り込みプログラムの異常終了や不正コード実行を引き起こす攻撃","aliases": ["Buffer Overflow"
    ],"distractors": ["SQLインジェクション","OSコマンドインジェクション","ディレクトリトラバーサル"
    ]
  },
  {"term":"中間者攻撃","meaning":"通信を行う二者間に割り込み通信内容の盗聴や改ざんを行う攻撃","aliases": ["MITM"
    ],"distractors": ["MITB攻撃","第三者中継","IPスプーフィング"
    ]
  },
  {"term":"MITB攻撃","meaning":"マルウェアに感染させたブラウザ上で通信内容を盗聴・改ざんし不正送金などを実行する攻撃","aliases": ["Man-in-the-Browser"
    ],"distractors": ["中間者攻撃","セッションハイジャック","リプレイ攻撃"
    ]
  },
  {"term":"第三者中継","meaning":"設定不備のメールサーバを経由させて迷惑メールなどを大量送信させる不正利用","aliases": ["Open Relay"
    ],"distractors": ["中間者攻撃","IPスプーフィング","DNSキャッシュポイズニング"
    ]
  },
  {"term":"IPスプーフィング","meaning":"送信元のIPアドレスを偽装してアクセス制限を回避したり攻撃元を隠蔽したりする手法","aliases": ["IP Spoofing"
    ],"distractors": ["DNSキャッシュポイズニング","中間者攻撃","第三者中継"
    ]
  },
  {"term":"DNSキャッシュポイズニング","meaning":"DNSサーバに偽のドメイン名とIPアドレスの対応情報を記憶させ不正サイトへ誘導する攻撃","aliases": ["DNS Cache Poisoning"
    ],"distractors": ["IPスプーフィング","フィッシング","SEOポイズニング"
    ]
  },
  {"term":"フィッシング","meaning":"実在の組織を装った偽メールや偽Webサイトを用いてID・パスワードやカード情報を盗み取る詐欺手法","aliases": ["Phishing"
    ],"distractors": ["DNSキャッシュポイズニング","標的型攻撃","水飲み場型攻撃"
    ]
  },
  {"term":"セッションハイジャック","meaning":"正規利用者のセッションIDを盗み取るなどしてログイン状態を乗っ取る攻撃","aliases": ["Session Hijacking"
    ],"distractors": ["リプレイ攻撃","MITB攻撃","クロスサイトリクエストフォージェリ"
    ]
  },
  {"term":"リプレイ攻撃","meaning":"盗聴などで入手した正規の認証データをそのまま再送してシステムへのログインや操作を成功させる攻撃","aliases": ["Replay Attack"
    ],"distractors": ["セッションハイジャック","中間者攻撃","ブルートフォース攻撃"
    ]
  },
  {"term":"DoS攻撃","meaning":"単一の端末から大量の要求を送りサービスを停止させる攻撃。","aliases": ["Denial of Service"
    ],"distractors": ["DDoS攻撃","標的型攻撃","ゼロデイ攻撃"
    ]
  },
  {"term":"DDoS攻撃","meaning":"ボットネットなど多数の分散端末から一斉にアクセスを集中させる攻撃。","aliases": ["Distributed Denial of Service"
    ],"distractors": ["DoS攻撃","ボットネット","APT"
    ]
  },
  {"term":"標的型攻撃","meaning":"特定の企業や官公庁などの組織に狙いを定め機密情報の窃取などを目的に執拗に行うサイバー攻撃","aliases": ["Targeted Attack"
    ],"distractors": ["APT","水飲み場型攻撃","やり取り型攻撃"
    ]
  },
  {"term":"APT","meaning":"高度な技術を持つ攻撃者が長期間にわたり潜伏しながら継続的に行う持続的標的型攻撃","aliases": ["Advanced Persistent Threat"
    ],"distractors": ["標的型攻撃","水飲み場型攻撃","ゼロデイ攻撃"
    ]
  },
  {"term":"水飲み場型攻撃","meaning":"標的となる組織の従業員が頻繁に閲覧するWebサイトを改ざんしアクセスした端末をマルウェアに感染させる攻撃","aliases": ["Watering Hole Attack"
    ],"distractors": ["標的型攻撃","やり取り型攻撃","SEOポイズニング"
    ]
  },
  {"term":"やり取り型攻撃","meaning":"複数回のメールのやり取りを重ねて相手を信用させた上で不正なファイルやURLを開かせる標的型攻撃の手法","aliases": ["Interactive Targeted Attack"
    ],"distractors": ["水飲み場型攻撃","SEOポイズニング","標的型攻撃"
    ]
  },
  {"term":"SEOポイズニング","meaning":"検索エンジンの順位を不正に操作し悪意あるWebサイトを検索結果の上位に表示させて誘導する攻撃","aliases": ["SEO Poisoning"
    ],"distractors": ["DNSキャッシュポイズニング","水飲み場型攻撃","フィッシング"
    ]
  },
  {"term":"ゼロデイ攻撃","meaning":"ソフトウェアの脆弱性が発見されてから修正パッチが提供されるまでの間にその弱点を突いて行われる攻撃","aliases": ["Zero-day Attack"
    ],"distractors": ["標的型攻撃","APT","バッファオーバーフロー"
    ]
  },
  {"term":"Living off the Land","meaning":"OS標準の管理ツールや正規のクラウドサービスなどを攻撃者が本来の目的とは異なる侵入・活動に悪用する手口","aliases": ["Living off the Land"
    ],"distractors": ["ファイルレスマルウェア","バックドア","ラテラルムーブメント"
    ]
  },
  {"term":"AI悪用攻撃","meaning":"生成AIなどを用いて精巧なフィッシングメールやマルウェアの作成、自動化された脆弱性探索などを行うサイバー攻撃","aliases": ["AI-powered Attack"
    ],"distractors": ["ディープフェイク","敵対的サンプル","プロンプトインジェクション攻撃"
    ]
  },
  {"term":"ディープフェイク","meaning":"AI技術を用いて人物の顔や声を精巧に合成し本人になりすました偽の動画や音声を作成する技術・悪用手法","aliases": ["Deepfake"
    ],"distractors": ["AIを悪用した攻撃","敵対的サンプル","ソーシャルエンジニアリング"
    ]
  },
  {"term":"敵対的サンプル","meaning":"AIの画像認識などに人間には気づかない微小なノイズを加えることで誤認識や誤分類を引き起こさせる入力データ","aliases": ["Adversarial Examples"
    ],"distractors": ["プロンプトインジェクション攻撃","AIを悪用した攻撃","ディープフェイク"
    ]
  },
  {"term":"プロンプトインジェクション攻撃","meaning":"生成AIへの入力文に特殊な指示を紛れ込ませ開発者の意図しない回答や機密情報の出力を引き出す攻撃","aliases": ["Prompt Injection"
    ],"distractors": ["敵対的サンプル","SQLインジェクション","OSコマンドインジェクション"
    ]
  },
  {"term":"フットプリンティング","meaning":"攻撃対象の組織やシステムについて公開情報やネットワーク調査などから事前に情報収集を行う偵察活動","aliases": ["Footprinting"
    ],"distractors": ["ポートスキャン","ラテラルムーブメント","サイバーキルチェーン"
    ]
  },
  {"term":"ポートスキャン","meaning":"外部から接続可能な通信ポートを順番に調査し稼働中のサービスや脆弱性の手がかりを探る行為","aliases": ["Port Scan"
    ],"distractors": ["フットプリンティング","ラテラルムーブメント","IPスプーフィング"
    ]
  },
  {"term":"RaaS","meaning":"ランサムウェアの作成や攻撃インフラの運用をサービスとして犯罪者に提供するビジネスモデル","aliases": ["Ransomware as a Service"
    ],"distractors": ["ランサムウェア","二重脅迫","ボットネット"
    ]
  },
  {"term":"ラテラルムーブメント","meaning":"組織内の端末に侵入した攻撃者が権限昇格や情報探索を行いながら内部ネットワークの他端末へ横展開する活動","aliases": ["Lateral Movement"
    ],"distractors": ["フットプリンティング","ポートスキャン","バックドア"
    ]
  },
  {"term":"CRYPTREC暗号リスト","meaning":"電子政府推奨暗号リストなど安全性や実装性能を評価して日本政府が推奨する暗号技術のリスト","aliases": ["CRYPTREC Ciphers List"
    ],"distractors": ["共通鍵暗号方式","公開鍵暗号方式","ハイブリッド暗号"
    ]
  },
  {"term":"共通鍵暗号方式","meaning":"データの暗号化と復号に同じ一つの秘密鍵を使用する処理速度に優れた暗号方式","aliases": ["対称鍵暗号方式"
    ],"distractors": ["公開鍵暗号方式","ハイブリッド暗号","ハッシュ関数"
    ]
  },
  {"term":"公開鍵暗号方式","meaning":"公開鍵と秘密鍵のペアを用い一方で暗号化したデータをもう一方の鍵でのみ復号できる暗号方式","aliases": ["非対称鍵暗号方式"
    ],"distractors": ["共通鍵暗号方式","ハイブリッド暗号","デジタル署名"
    ]
  },
  {"term":"AES","meaning":"米国標準技術局が選定した現在広く利用されている代表的な共通鍵暗号アルゴリズム","aliases": ["Advanced Encryption Standard"
    ],"distractors": ["RSA暗号","SHA-256","共通鍵暗号方式"
    ]
  },
  {"term":"RSA暗号","meaning":"大きな合成数の素因数分解が困難であることを安全性の根拠とする代表的な公開鍵暗号方式","aliases": ["RSA"
    ],"distractors": ["AES","共通鍵暗号方式","ハッシュ関数"
    ]
  },
  {"term":"ハイブリッド暗号","meaning":"データの暗号化に高速な共通鍵暗号を使いその共通鍵の受け渡しに公開鍵暗号を用いる暗号方式","aliases": ["Hybrid Encryption"
    ],"distractors": ["共通鍵暗号方式","公開鍵暗号方式","RSA暗号"
    ]
  },
  {"term":"ハッシュ関数","meaning":"任意のデータから一定長の不規則な値（ハッシュ値）を生成し元のデータに戻せない一方向性の関数","aliases": ["Hash Function"
    ],"distractors": ["共通鍵暗号方式","公開鍵暗号方式","デジタル署名"
    ]
  },
  {"term":"鍵管理","meaning":"暗号鍵の生成・配布・保管・更新・廃棄までのライフサイクル全体を安全に運用管理すること","aliases": ["Key Management"
    ],"distractors": ["危殆化","ストレージ暗号化","PKI"
    ]
  },
  {"term":"ストレージ暗号化","meaning":"HDDやSSDなどの記憶装置全体または領域単位でデータを暗号化し盗難・紛失時の情報漏えいを防ぐ技術","aliases": ["Storage Encryption"
    ],"distractors": ["ファイル暗号化","鍵管理","ハイブリッド暗号"
    ]
  },
  {"term":"ファイル暗号化","meaning":"特定のファイルやフォルダ単位で暗号化を行い権限のない第三者による内容の閲覧を防ぐ技術","aliases": ["File Encryption"
    ],"distractors": ["ストレージ暗号化","鍵管理","デジタル署名"
    ]
  },
  {"term":"危殆化","meaning":"計算機の性能向上や新たな解読手法の発見により従来安全とされていた暗号技術の安全性が低下すること","aliases": ["Compromise"
    ],"distractors": ["鍵管理","ハッシュ関数","ハイブリッド暗号"
    ]
  },
  {"term":"デジタル署名","meaning":"送信者の秘密鍵で生成した署名を公開鍵で検証することで作成者の真正性とデータの非改ざん性を証明する仕組み","aliases": ["電子署名"
    ],"distractors": ["タイムスタンプ","メッセージ認証","デジタル証明書"
    ]
  },
  {"term":"タイムスタンプ","meaning":"ある時刻にその電子データが存在していたこととそれ以降改ざんされていないことを第三者機関が証明する技術","aliases": ["Timestamp"
    ],"distractors": ["デジタル署名","メッセージダイジェスト","CRL"
    ]
  },
  {"term":"メッセージダイジェスト","meaning":"ハッシュ関数によって元のメッセージから生成される固定長の要約値（ハッシュ値）","aliases": ["Message Digest"
    ],"distractors": ["デジタル署名","MAC","タイムスタンプ"
    ]
  },
  {"term":"メッセージ認証","meaning":"通信データが送信元から送られた真正なものであり途中で改ざんされていないことを確認する仕組み","aliases": ["Message Authentication"
    ],"distractors": ["デジタル署名","チャレンジレスポンス認証","リスクベース認証"
    ]
  },
  {"term":"MAC","meaning":"送信者と受信者が共有する秘密鍵とメッセージから計算される改ざん検知および送信元認証用の符号","aliases": ["メッセージ認証コード"
    ],"distractors": ["デジタル署名","メッセージダイジェスト","チャレンジレスポンス認証"
    ]
  },
  {"term":"チャレンジレスポンス認証","meaning":"サーバが生成したランダムな値（チャレンジ）とパスワードから計算した応答値（レスポンス）を照合し盗聴を防ぐ認証方式","aliases": ["Challenge-Response Authentication"
    ],"distractors": ["リスクベース認証","多要素認証","シングルサインオン"
    ]
  },
  {"term":"リスクベース認証","meaning":"普段と異なる端末やIPアドレスからのアクセスなどリスクが高いと判断された場合に追加の認証を要求する方式","aliases": ["Risk-based Authentication"
    ],"distractors": ["チャレンジレスポンス認証","多要素認証","パスワードレス認証"
    ]
  },
  {"term":"ログイン","meaning":"IDやパスワードなどの認証情報を用いてシステムやサービスの利用を開始する手続き","aliases": ["Login"
    ],"distractors": ["アクセス管理","シングルサインオン","eKYC"
    ]
  },
  {"term":"アクセス管理","meaning":"利用者の識別・認証と権限付与を適切に運用し許可された者だけが資源を利用できるよう制御すること","aliases": ["Access Management"
    ],"distractors": ["ログイン","シングルサインオン","リスクベース認証"
    ]
  },
  {"term":"ICカード","meaning":"集積回路（ICチップ）を内蔵し高い耐タンパ性を持つ認証や決済などに利用されるカード","aliases": ["Smart Card"
    ],"distractors": ["PINコード","セキュリティトークン","ワンタイムパスワード"
    ]
  },
  {"term":"PINコード","meaning":"ICカードや端末の本人確認に用いられる4桁などの暗証番号","aliases": ["PIN"
    ],"distractors": ["ICカード","ワンタイムパスワード","セキュリティトークン"
    ]
  },
  {"term":"ワンタイムパスワード","meaning":"一度の認証または短時間のみ有効で使い捨てられるパスワード","aliases": ["OTP"
    ],"distractors": ["多要素認証","パスワードレス認証","セキュリティトークン"
    ]
  },
  {"term":"多要素認証","meaning":"知識・所持・生体の3要素のうち2つ以上の異なる要素を組み合わせて本人確認を行う認証方式","aliases": ["MFA"
    ],"distractors": ["多段階認証","ワンタイムパスワード","リスクベース認証"
    ]
  },
  {"term":"多段階認証","meaning":"認証の手続きを複数の段階に分けて順番に確認を行う認証方式（同一要素の組合せも含む）","aliases": ["Multi-step Authentication"
    ],"distractors": ["多要素認証","シングルサインオン","チャレンジレスポンス認証"
    ]
  },
  {"term":"パスワードレス認証","meaning":"従来のパスワードを使わず生体認証やセキュリティキー・公開鍵暗号などで本人確認を行う認証方式","aliases": ["Passwordless Authentication"
    ],"distractors": ["多要素認証","ワンタイムパスワード","シングルサインオン"
    ]
  },
  {"term":"EMV3-Dセキュア","meaning":"クレジットカード決済時に端末情報などを基にリスク判定を行い必要に応じて追加認証を求める本人認証サービス","aliases": ["3Dセキュア2.0"
    ],"distractors": ["リスクベース認証","eKYC","CAPTCHA"
    ]
  },
  {"term":"セキュリティトークン","meaning":"ワンタイムパスワードの生成や暗号鍵の保持を行い認証に利用する専用機器やソフトウェア","aliases": ["Security Token"
    ],"distractors": ["ワンタイムパスワード","ICカード","PINコード"
    ]
  },
  {"term":"シングルサインオン","meaning":"一度の認証手続きを行うだけで連携する複数のシステムやクラウドサービスを利用できる仕組み","aliases": ["SSO"
    ],"distractors": ["多段階認証","多要素認証","アクセス管理"
    ]
  },
  {"term":"CAPTCHA","meaning":"歪んだ文字の判読や画像の選択などにより操作者が自動プログラムではなく人間であることを確認する仕組み","aliases": ["キャプチャ"
    ],"distractors": ["eKYC","EMV3-Dセキュア","パスワードリマインダ"
    ]
  },
  {"term":"パスワードリマインダ","meaning":"パスワードを忘れた利用者が秘密の質問や登録メールなどを通じて再設定や確認を行う機能","aliases": ["Password Reminder"
    ],"distractors": ["CAPTCHA","ワンタイムパスワード","パスワードレス認証"
    ]
  },
  {"term":"eKYC","meaning":"スマートフォンで本人確認書類と顔写真を撮影するなどしてオンライン上で完結させる本人確認手法","aliases": ["電子的本人確認"
    ],"distractors": ["CAPTCHA","EMV3-Dセキュア","生体認証"
    ]
  },
  {"term":"身体的特徴","meaning":"指紋・顔・虹彩・静脈など個人の身体そのものが持つ変化しにくい生体認証用の特徴","aliases": ["Physiological Characteristics"
    ],"distractors": ["行動的特徴","本人拒否率","他人受入率"
    ]
  },
  {"term":"行動的特徴","meaning":"筆跡・キーストローク・歩き方など個人の癖や動作のパターンに基づく生体認証用の特徴","aliases": ["Behavioral Characteristics"
    ],"distractors": ["身体的特徴","本人拒否率","他人受入率"
    ]
  },
  {"term":"本人拒否率","meaning":"生体認証において正規の本人であるにもかかわらず誤って認証を拒否してしまう確率","aliases": ["FRR"
    ],"distractors": ["他人受入率","身体的特徴","行動的特徴"
    ]
  },
  {"term":"他人受入率","meaning":"生体認証において本人ではない他人を誤って正規の本人として認証してしまう確率","aliases": ["FAR"
    ],"distractors": ["本人拒否率","身体的特徴","行動的特徴"
    ]
  },
  {"term":"PKI","meaning":"認証局が発行するデジタル証明書を用いて公開鍵の正当性を保証し安全な通信や電子署名を実現する基盤","aliases": ["公開鍵基盤"
    ],"distractors": ["デジタル証明書","ルート証明書","トラストアンカー"
    ]
  },
  {"term":"デジタル証明書","meaning":"公開鍵とその所有者の情報を認証局のデジタル署名によって関連付け正当性を証明する電子データ","aliases": ["電子証明書"
    ],"distractors": ["PKI","サーバ証明書","クライアント証明書"
    ]
  },
  {"term":"ルート証明書","meaning":"認証局階層の最上位に位置するルート認証局が自分自身の秘密鍵で署名した自己署名証明書","aliases": ["Root Certificate"
    ],"distractors": ["中間CA証明書","サーバ証明書","トラストアンカー"
    ]
  },
  {"term":"トラストアンカー","meaning":"PKIの証明書検証において無条件に信頼の起点として扱われるルート認証局やその公開鍵・証明書","aliases": ["Trust Anchor"
    ],"distractors": ["ルート証明書","中間CA証明書","CRL"
    ]
  },
  {"term":"中間CA証明書","meaning":"ルート認証局から信頼を委任され実際の証明書発行業務を担う中間認証局に対して発行される証明書","aliases": ["Intermediate CA Certificate"
    ],"distractors": ["ルート証明書","サーバ証明書","クライアント証明書"
    ]
  },
  {"term":"サーバ証明書","meaning":"Webサーバなどの運営者の実在性を証明し通信経路の暗号化を行うためにサーバに導入するデジタル証明書","aliases": ["SSL/TLSサーバ証明書"
    ],"distractors": ["クライアント証明書","中間CA証明書","ルート証明書"
    ]
  },
  {"term":"クライアント証明書","meaning":"利用者や端末の正当性を証明し特定の端末からのみアクセスを許可する認証などに用いるデジタル証明書","aliases": ["Client Certificate"
    ],"distractors": ["サーバ証明書","中間CA証明書","デジタル証明書"
    ]
  },
  {"term":"CRL","meaning":"有効期限内に鍵の漏えいなどの理由で失効したデジタル証明書のシリアル番号を一覧化したリスト","aliases": ["証明書失効リスト"
    ],"distractors": ["トラストアンカー","デジタル証明書","PKI"
    ]
  }
];

window.TERM_BANK["情報セキュリティ管理"] = [
  {"term":"情報資産","meaning":"組織にとって価値があり保護すべき対象となる情報やシステム・媒体・ノウハウなどの総称","aliases": ["Information Asset"
    ],"distractors": ["情報資産台帳","リスク源","管理目的"
    ]
  },
  {"term":"リスクマネジメント","meaning":"リスクに関して組織を指揮し統制するための調整された一連の活動","aliases": ["Risk Management"
    ],"distractors": ["リスクアセスメント","情報セキュリティガバナンス","パフォーマンス評価"
    ]
  },
  {"term":"監視","meaning":"システムやネットワークの稼働状況・アクセス履歴を継続的に観察し異常や兆候を把握すること","aliases": ["Monitoring"
    ],"distractors": ["インシデントハンドリング","パフォーマンス評価","アカウント管理"
    ]
  },
  {"term":"情報セキュリティ事象","meaning":"システムやネットワークにおける状態の変化全般。","aliases": ["Information Security Event"
    ],"distractors": ["情報セキュリティインシデント","インシデントハンドリング","監視"
    ]
  },
  {"term":"情報セキュリティインシデント","meaning":"事業運営に実際の被害や重大な脅威をもたらすセキュリティ上の事故・事象。","aliases": ["Information Security Incident"
    ],"distractors": ["情報セキュリティ事象","緊急事態の区分","被害状況の調査手法"
    ]
  },
  {"term":"アカウント管理","meaning":"利用者の登録・権限変更・削除や棚卸しを行い不正利用や退職者アカウントの放置を防ぐ管理活動","aliases": ["Account Management"
    ],"distractors": ["最小権限の原則","情報資産台帳","職務規程"
    ]
  },
  {"term":"最小権限の原則","meaning":"利用者やプログラムに対し業務遂行に必要最小限のアクセス権限のみを付与するセキュリティの基本原則","aliases": ["Principle of Least Privilege"
    ],"distractors": ["アカウント管理","クラウドサービスの責任共有モデル","リスク基準"
    ]
  },
  {"term":"責任共有モデル","meaning":"クラウド提供者と利用者の間でインフラからデータまでのセキュリティ管理責任を分担する考え方","aliases": ["Shared Responsibility Model"
    ],"distractors": ["外部委託やクラウドサービスの利用時における情報セキュリティ","サプライチェーンリスク","外部サービス利用のリスク"
    ]
  },
  {"term":"サイバーハイジーン","meaning":"パッチ適用やアカウント棚卸し・バックアップなどシステムの健康状態を日常的に清潔・安全に保つ衛生管理の考え方","aliases": ["Cyber Hygiene"
    ],"distractors": ["情報資産の調査","監視","アカウント管理"
    ]
  },
  {"term":"情報資産台帳","meaning":"洗い出した情報資産の名称・保管場所・管理責任者・重要度・保存期間などを一覧化して記録した管理簿","aliases": ["Information Asset Register"
    ],"distractors": ["情報資産の調査","リスク登録簿","情報資産の重要性による分類と管理"
    ]
  },
  {"term":"財産損失","meaning":"設備の破壊・データの消失・復旧費用や身代金の支払いなど直接的な金銭や資産の減少による損害","aliases": ["Property Loss"
    ],"distractors": ["責任損失","純収益の喪失","人的損失"
    ]
  },
  {"term":"責任損失","meaning":"情報漏えいやシステム停止により顧客や取引先への損害賠償責任・違約金・罰金などが生じる法的・金銭的損害","aliases": ["Liability Loss"
    ],"distractors": ["財産損失","純収益の喪失","人的損失"
    ]
  },
  {"term":"純収益の喪失","meaning":"システム停止に伴う営業機会の逸失や信用の低下による売上減少・顧客離れから生じる利益の損失","aliases": ["Loss of Net Income"
    ],"distractors": ["財産損失","責任損失","人的損失"
    ]
  },
  {"term":"人的損失","meaning":"事故対応による従業員の過重労働・健康被害や優秀な人材の流出・士気低下など組織の人的資源に関する損失","aliases": ["Personnel Loss"
    ],"distractors": ["財産損失","責任損失","純収益の喪失"
    ]
  },
  {"term":"オペレーショナルリスク","meaning":"業務プロセスや人の過失・不正・システム障害など日常の事業運営上の不備から生じる損失リスク","aliases": ["Operational Risk"
    ],"distractors": ["サプライチェーンリスク","外部サービス利用のリスク","地政学的リスク"
    ]
  },
  {"term":"サプライチェーンリスク","meaning":"製品の製造・流通やシステム開発・保守に関わる委託先・取引先を経由してサイバー攻撃や情報漏えいが発生するリスク","aliases": ["Supply Chain Risk"
    ],"distractors": ["オペレーショナルリスク","外部サービス利用のリスク","地政学的リスク"
    ]
  },
  {"term":"SNS利用リスク","meaning":"従業員や公式アカウントの不適切な投稿・誤送信などにより炎上・機密漏えい・ブランド毀損が発生するリスク","aliases": ["Social Media Risk"
    ],"distractors": ["外部サービス利用のリスク","モラルハザード","ソーシャルメディアガイドライン"
    ]
  },
  {"term":"地政学的リスク","meaning":"特定の国や地域の政治的緊張・紛争・法規制変更などにより海外拠点やデータセンターの運用が脅かされるリスク","aliases": ["Geopolitical Risk"
    ],"distractors": ["オペレーショナルリスク","サプライチェーンリスク","外部サービス利用のリスク"
    ]
  },
  {"term":"モラルハザード","meaning":"セキュリティ対策や保険の存在に安心しきって規律が緩み不注意や不正行為が起きやすくなる倫理観の欠如状態","aliases": ["Moral Hazard"
    ],"distractors": ["SNSによる情報発信のリスク","リスク忌避","リスク選好"
    ]
  },
  {"term":"年間予想損失額","meaning":"1回の事故による予想損失額に年間発生頻度を掛けて算出する1年あたりの期待損失額","aliases": ["ALE"
    ],"distractors": ["得点法","コスト要因","リスクの定量的分析"
    ]
  },
  {"term":"得点法","meaning":"脅威の発生可能性や影響度などを段階別の点数で評価し合計点や積算点でリスクの大きさを比較する手法","aliases": ["Scoring Method"
    ],"distractors": ["年間予想損失額","リスクマトリックス","リスクの定性的分析"
    ]
  },
  {"term":"コスト要因","meaning":"対策の導入費用・運用維持費・業務効率への影響などセキュリティ対策の実施に伴い考慮すべき費用面の要素","aliases": ["Cost Factor"
    ],"distractors": ["年間予想損失額","得点法","リスク基準"
    ]
  },
  {"term":"リスク基準","meaning":"リスクの重大性を評価し受容できるか対策が必要かを判断するために組織があらかじめ定める比較用の基準","aliases": ["Risk Criteria"
    ],"distractors": ["リスクレベル","リスクマトリックス","リスク評価"
    ]
  },
  {"term":"リスクレベル","meaning":"影響度と発生可能性の組合せによって表されるリスクの大きさの度合い","aliases": ["Risk Level"
    ],"distractors": ["リスク基準","リスクマトリックス","リスク選好"
    ]
  },
  {"term":"リスクマトリックス","meaning":"発生可能性と影響度を縦軸と横軸に配置してリスクレベルを視覚的に分類・評価する表","aliases": ["Risk Matrix"
    ],"distractors": ["リスクレベル","得点法","リスク基準"
    ]
  },
  {"term":"リスク所有者","meaning":"特定のリスクを管理し対応策の決定や実施に対して説明責任と権限を持つ者","aliases": ["Risk Owner"
    ],"distractors": ["リスク源","リスク登録簿","情報セキュリティ委員会"
    ]
  },
  {"term":"リスク源","meaning":"単独または他の要素と組み合わさってリスクを生み出す可能性のある事象や要因","aliases": ["Risk Source"
    ],"distractors": ["リスク所有者","脅威","脆弱性"
    ]
  },
  {"term":"リスクアセスメント","meaning":"リスク特定・リスク分析・リスク評価を順に行いリスクの全体像と対応優先度を明確にする一連の手順","aliases": ["Risk Assessment Process"
    ],"distractors": ["リスクマネジメント","リスク対応計画","リスクコミュニケーション"
    ]
  },
  {"term":"リスク忌避","meaning":"不確実性や損失の可能性をできる限り避け安全性を重視する意思決定の態度","aliases": ["Risk Aversion"
    ],"distractors": ["リスク選好","リスク回避","モラルハザード"
    ]
  },
  {"term":"リスク選好","meaning":"組織が目標を達成するために積極的に受け入れようとするリスクの量と種類","aliases": ["Risk Appetite"
    ],"distractors": ["リスク忌避","リスク保有","リスク基準"
    ]
  },
  {"term":"リスクの定性的分析","meaning":"専門家の知見やチェックリストなどを用いリスクの大きさを「高・中・低」などの言葉や段階で評価する手法","aliases": ["Qualitative Risk Analysis"
    ],"distractors": ["リスクの定量的分析","得点法","リスクマトリックス"
    ]
  },
  {"term":"リスクの定量的分析","meaning":"被害額や発生確率などの数値データを用いてリスクの大きさを金額や指標で具体的に算出する手法","aliases": ["Quantitative Risk Analysis"
    ],"distractors": ["リスクの定性的分析","年間予想損失額","コスト要因"
    ]
  },
  {"term":"リスクコントロール","meaning":"予防・検知・是正などの技術的・運用的対策でリスクの頻度や被害を抑える活動。","aliases": ["Risk Control"
    ],"distractors": ["リスクファイナンシング","リスクヘッジ","リスク回避"
    ]
  },
  {"term":"リスクヘッジ","meaning":"分散配置や二重化・契約上の工夫などによって損失が発生した場合の影響を和らげ回避する手法","aliases": ["Risk Hedge"
    ],"distractors": ["リスクコントロール","リスクファイナンシング","リスク共有"
    ]
  },
  {"term":"リスクファイナンシング","meaning":"保険への加入や引当金の確保など、事故発生時の損失に資金的な備えを行う活動。","aliases": ["Risk Financing"
    ],"distractors": ["リスクコントロール","リスクヘッジ","サイバー保険"
    ]
  },
  {"term":"サイバー保険","meaning":"サイバー攻撃や情報漏えいによる損害賠償・原因調査・システム復旧などの費用を補償する損害保険","aliases": ["Cyber Insurance"
    ],"distractors": ["リスクファイナンシング","リスク共有","責任損失"
    ]
  },
  {"term":"リスク回避","meaning":"リスクの原因となる業務やシステムの利用自体を停止・撤退する対応。","aliases": ["Risk Avoidance"
    ],"distractors": ["リスク共有","リスク保有","リスクコントロール"
    ]
  },
  {"term":"リスク共有","meaning":"保険や外部委託契約により、損害や責任の一部を他者と分担・移転する対応。","aliases": ["Risk Sharing"
    ],"distractors": ["リスク回避","リスク保有","サイバー保険"
    ]
  },
  {"term":"リスク保有","meaning":"リスクが許容範囲内として追加対策を行わず、損失を自社で引き受ける対応。","aliases": ["Risk Retention"
    ],"distractors": ["リスク回避","リスク共有","残留リスク"
    ]
  },
  {"term":"リスク集約","meaning":"複数の個別リスクを関連性や影響範囲ごとに統合し組織全体としての総合的なリスクを把握・管理すること","aliases": ["Risk Aggregation"
    ],"distractors": ["リスク対応計画","リスク登録簿","リスクマトリックス"
    ]
  },
  {"term":"残留リスク","meaning":"リスク対応を実施した後に依然として残っているリスク","aliases": ["Residual Risk"
    ],"distractors": ["リスク保有","リスク基準","リスク所有者"
    ]
  },
  {"term":"リスク対応計画","meaning":"選択したリスク対応策の実施手順・担当者・スケジュール・必要資源などを具体化した計画書","aliases": ["Risk Treatment Plan"
    ],"distractors": ["リスク登録簿","リスクコミュニケーション","緊急時対応計画"
    ]
  },
  {"term":"リスク登録簿","meaning":"特定されたリスクの内容・分析結果・リスク所有者・対応策の進捗などを一元的に記録・管理する台帳","aliases": ["Risk Register"
    ],"distractors": ["リスク対応計画","情報資産台帳","リスク集約"
    ]
  },
  {"term":"リスクコミュニケーション","meaning":"利害関係者間でリスクに関する情報や認識を双方向に共有し合意形成を図ること","aliases": ["Risk Communication"
    ],"distractors": ["リスクアセスメント","リスク対応計画","リスク登録簿"
    ]
  },
  {"term":"緊急事態区分","meaning":"発生した事象の深刻度や事業への影響度に応じて緊急対応のレベルを分類すること","aliases": ["Emergency Classification"
    ],"distractors": ["緊急時対応計画","災害復旧","障害復旧"
    ]
  },
  {"term":"緊急時対応計画","meaning":"重大な事故や災害、サイバー攻撃などの緊急事態が発生した際の初動や連絡体制を定めた計画","aliases": ["コンティンジェンシープラン","Contingency Plan"
    ],"distractors": ["復旧計画","事業継続計画","リスク対応計画"
    ]
  },
  {"term":"復旧計画","meaning":"緊急事態によって中断した業務やシステムを通常状態へ戻すための具体的な手順や体制の計画","aliases": ["Recovery Plan"
    ],"distractors": ["緊急時対応計画","災害復旧","障害復旧"
    ]
  },
  {"term":"災害復旧","meaning":"自然災害や大規模な事故で損壊した情報システムやインフラを復旧させる取り組み","aliases": ["DR","Disaster Recovery"
    ],"distractors": ["障害復旧","緊急時対応計画","バックアップによる対策"
    ]
  },
  {"term":"障害復旧","meaning":"機器の故障やシステムエラーなどによる機能停止から通常の稼働状態へ回復させること","aliases": ["Failure Recovery"
    ],"distractors": ["災害復旧","緊急事態の区分","被害状況の調査手法"
    ]
  },
  {"term":"セキュリティ基本方針","meaning":"組織全体の情報セキュリティに対する経営陣の基本的な考え方や取り組み姿勢を示した最上位の文書","aliases": ["情報セキュリティ基本方針","Information Security Policy"
    ],"distractors": ["情報セキュリティ目的","情報セキュリティ対策基準","プライバシーポリシー"
    ]
  },
  {"term":"セキュリティ目的","meaning":"情報セキュリティ方針と整合性を保ちながら組織が達成すべき具体的で測定可能な目標","aliases": ["Information Security Objectives"
    ],"distractors": ["情報セキュリティ方針","情報セキュリティ対策基準","管理目的"
    ]
  },
  {"term":"セキュリティ対策基準","meaning":"情報セキュリティ方針を実現するために、組織全体で遵守すべき具体的なルールや基準を定めた文書","aliases": ["Information Security Standards"
    ],"distractors": ["情報セキュリティ方針","情報セキュリティ目的","情報管理規程"
    ]
  }
];

window.TERM_BANK["ITインフラ・ネットワーク・DB"] = [
  {"term":"デュアルシステム","meaning":"2系統のシステムで同じ処理を同時に実行し結果を照合する高信頼構成。","aliases": ["Dual System"
    ],"distractors": ["デュプレックスシステム","クラスタシステム","シンクライアント"
    ]
  },
  {"term":"デュプレックスシステム","meaning":"主系が稼働し従系が待機し、障害発生時に切替を行って処理を継続する構成。","aliases": ["Duplex System"
    ],"distractors": ["デュアルシステム","マルチプロセッサ","負荷分散"
    ]
  },
  {"term":"ホットサイト","meaning":"バックアップサイトのうち、常時同期を行い即座に業務を切り替えて再開できる運用形態","aliases": ["Hot Site"
    ],"distractors": ["ウォームサイト","コールドサイト","ミラーリング"
    ]
  },
  {"term":"ウォームサイト","meaning":"機器や回線は導入済みでデータ等を搬入・設定して数時間〜数日で復旧させるバックアップサイト","aliases": ["Warm Site"
    ],"distractors": ["ホットサイト","コールドサイト","デュプレックスシステム"
    ]
  },
  {"term":"コールドサイト","meaning":"設置スペースや電源のみを確保しておき、災害発生後に機材を搬入して構築・復旧させるサイト","aliases": ["Cold Site"
    ],"distractors": ["ホットサイト","ウォームサイト","ホットスペア"
    ]
  },
  {"term":"シンクライアント","meaning":"端末側にアプリケーションやデータを保持せずサーバ側で大半の処理を行うシステム形態","aliases": ["Thin Client"
    ],"distractors": ["ファットクライアント","VDI","ピアツーピア"
    ]
  },
  {"term":"VDI","meaning":"サーバ上に構築された仮想デスクトップ環境をネットワーク経由で利用する技術","aliases": ["Virtual Desktop Infrastructure"
    ],"distractors": ["VM","SaaS","エッジコンピューティング"
    ]
  },
  {"term":"RAID","meaning":"複数のハードディスクを組み合わせて1つの論理的なドライブとして運用し冗長性や速度を高める技術","aliases": ["Redundant Array of Inexpensive Disks"
    ],"distractors": ["NAS","SAN","UPS"
    ]
  },
  {"term":"NAS","meaning":"LANに直接接続して複数のコンピュータからファイル単位で共有アクセスできるストレージ装置","aliases": ["Network Attached Storage"
    ],"distractors": ["SAN","RAID","VDI"
    ]
  },
  {"term":"SAN","meaning":"サーバとストレージ装置間を高速な専用ネットワーク（光ファイバ等）で接続するシステム構造","aliases": ["Storage Area Network"
    ],"distractors": ["NAS","RAID","LAN"
    ]
  },
  {"term":"フォールトトレラント","meaning":"一部に障害が起きても予備系等でシステムを停止せず継続稼働させる設計。","aliases": ["Fault Tolerant"
    ],"distractors": ["フェールセーフ","フールプルーフ","フェールソフト"
    ]
  },
  {"term":"フェールセーフ","meaning":"障害発生時に常に安全側の状態（停止・遮断等）へ移行させる設計思想。","aliases": ["Fail Safe"
    ],"distractors": ["フールプルーフ","フォールトトレラント","フェールソフト"
    ]
  },
  {"term":"フールプルーフ","meaning":"利用者が誤った操作をしても事故や障害を引き起こさない設計。","aliases": ["Fool Proof"
    ],"distractors": ["フェールセーフ","フォールトトレラント","ヒューマンエラー"
    ]
  },
  {"term":"フェールソフト","meaning":"障害が発生した際に機能を一部低下させてもシステム全体の停止を避け処理を継続させる考え方","aliases": ["Fail Soft","縮退運転"
    ],"distractors": ["フェールセーフ","フォールトトレラント","フールプルーフ"
    ]
  },
  {"term":"MTBF","meaning":"システムが故障せずに正常に稼働している時間の平均値（平均故障間隔）","aliases": ["Mean Time Between Failures"
    ],"distractors": ["MTTR","稼働率","スループット"
    ]
  },
  {"term":"MTTR","meaning":"システムの故障発生から修理・復旧が完了するまでの時間の平均値（平均修復時間）","aliases": ["Mean Time To Repair"
    ],"distractors": ["MTBF","レスポンスタイム","稼働率"
    ]
  },
  {"term":"稼働率","meaning":"システムが一定時間内で正常に稼働している時間の割合（MTBF / (MTBF + MTTR)）","aliases": ["Availability Ratio"
    ],"distractors": ["スループット","ターンアラウンドタイム","レスポンスタイム"
    ]
  },
  {"term":"関係データベース","meaning":"データを行と列からなる2次元の表形式で管理するデータベース構造","aliases": ["RDB","Relational Database"
    ],"distractors": ["NoSQL","データウェアハウス","データディクショナリ"
    ]
  },
  {"term":"SQL","meaning":"関係データベースのデータ検索や操作・定義を行うための標準言語","aliases": ["Structured Query Language"
    ],"distractors": ["HTML","XML","JSON"
    ]
  },
  {"term":"主キー","meaning":"表の中のレコード（行）を唯一に識別するための項目（重複やNULLは不可）","aliases": ["Primary Key"
    ],"distractors": ["外部キー","複合キー","インデックス"
    ]
  },
  {"term":"外部キー","meaning":"他の表の主キーを参照し表同士の関連付けを行うための項目","aliases": ["Foreign Key"
    ],"distractors": ["主キー","複合キー","候補キー"
    ]
  },
  {"term":"正規化","meaning":"データの重複や矛盾を排除しデータベースの保守性・整合性を高める設計プロセス","aliases": ["Normalization"
    ],"distractors": ["インデックス化","排他制御","ロールバック"
    ]
  },
  {"term":"ACID属性","meaning":"トランザクション処理に求められる4つの特性（原子性・一貫性・独立性・永続性）","aliases": ["ACID Properties"
    ],"distractors": ["BASE特性","CRUD","CAPの定理"
    ]
  },
  {"term":"排他制御","meaning":"複数のトランザクションが同時に同じデータを更新する際の矛盾を防ぐためロックをかける制御","aliases": ["Exclusive Control"
    ],"distractors": ["フルバックアップ","差分バックアップ","増分バックアップ"
    ]
  },
  {"term":"デッドロック","meaning":"複数のトランザクションが互いに相手のロック解除を待ち続けて処理が進まなくなる状態","aliases": ["Deadlock"
    ],"distractors": ["ライブロック","排他制御","ロールフォワード"
    ]
  },
  {"term":"ロールバック","meaning":"トランザクション処理の途中で障害が発生した際、ログを用いて処理開始前の状態に戻す復旧処理","aliases": ["Rollback"
    ],"distractors": ["ロールフォワード","チェックポイント","差分バックアップ"
    ]
  },
  {"term":"ロールフォワード","meaning":"データベースの物理障害時、バックアップデータとログを用いて障害直前の状態まで再現・復旧する処理","aliases": ["Rollforward"
    ],"distractors": ["ロールバック","チェックポイント","増分バックアップ"
    ]
  },
  {"term":"差分バックアップ","meaning":"フルバックアップ以降に変更されたすべてのデータを毎回保存する方式。","aliases": ["Differential Backup"
    ],"distractors": ["増分バックアップ","フルバックアップ","世代管理"
    ]
  },
  {"term":"増分バックアップ","meaning":"前回のバックアップ（フルまたは増分）から変更されたデータのみを保存する方式。","aliases": ["Incremental Backup"
    ],"distractors": ["差分バックアップ","フルバックアップ","世代管理"
    ]
  },
  {"term":"データウェアハウス","meaning":"意思決定や分析のために社内の多様なシステムから時系列に収集・蓄積されたデータベース","aliases": ["DWH"
    ],"distractors": ["データディクショナリ","メタデータ","ビッグデータ"
    ]
  },
  {"term":"NoSQL","meaning":"関係データベース以外の構造を持つ柔軟で拡張性の高いデータベースの総称（Key-Value型等）","aliases": ["Not Only SQL"
    ],"distractors": ["RDB","SQL","DBMS"
    ]
  },
  {"term":"IPアドレス","meaning":"ネットワーク上の通信機器を識別するために割り振られる論理的な識別番号","aliases": ["IP Address"
    ],"distractors": ["MACアドレス","ポート番号","URL"
    ]
  },
  {"term":"IPv4","meaning":"32ビットで構成され、約43億個のアドレスを表現できる従来規格のIPアドレス","aliases": ["Internet Protocol version 4"
    ],"distractors": ["IPv6","MACアドレス","CIDR"
    ]
  },
  {"term":"IPv6","meaning":"128ビットで構成され実質的に無限のアドレス空間を提供する次世代のIPアドレス規格","aliases": ["Internet Protocol version 6"
    ],"distractors": ["IPv4","NAT","DHCP"
    ]
  },
  {"term":"MACアドレス","meaning":"ネットワークカード等の通信機器に物理的に割り振られた固有の識別番号","aliases": ["Media Access Control Address"
    ],"distractors": ["IPアドレス","ホスト名","SSID"
    ]
  },
  {"term":"ポート番号","meaning":"IPアドレスの下で通信を行うアプリケーションやサービス（HTTP:80等）を特定するための識別番号","aliases": ["Port Number"
    ],"distractors": ["IPアドレス","MACアドレス","ソケット"
    ]
  },
  {"term":"DNS","meaning":"ドメイン名とIPアドレスの相互変換を行うネームサービスシステム","aliases": ["Domain Name System"
    ],"distractors": ["DHCP","NTP","NAT"
    ]
  },
  {"term":"DHCP","meaning":"ネットワークに接続した端末へIPアドレスなどの設定情報を自動的に割り当てるプロトコル","aliases": ["Dynamic Host Configuration Protocol"
    ],"distractors": ["DNS","NAT","SNMP"
    ]
  },
  {"term":"NAT","meaning":"プライベートIPアドレスとグローバルIPアドレスを相互に変換する技術","aliases": ["Network Address Translation"
    ],"distractors": ["NAPT","DHCP","DNS"
    ]
  },
  {"term":"NAPT","meaning":"IPアドレスに加えてポート番号も変換することで1つのグローバルIPアドレスを複数端末で共有する技術","aliases": ["IPサイモン","IPマスカレード"
    ],"distractors": ["NAT","DHCP","プロキシ"
    ]
  },
  {"term":"VPN","meaning":"暗号化やトンネリング技術を用いて暗号化された安全な仮想専用線を構築する技術","aliases": ["Virtual Private Network"
    ],"distractors": ["VLAN","SDN","プロキシ"
    ]
  },
  {"term":"VLAN","meaning":"物理的な接続形態にとらわれずスイッチの設定により論理的なネットワークグループを構成する技術","aliases": ["Virtual LAN"
    ],"distractors": ["VPN","WAN","DMZ"
    ]
  },
  {"term":"SDN","meaning":"ネットワーク機器の制御機能をソフトウェアによって集中的に制御・管理する技術思想","aliases": ["Software Defined Networking"
    ],"distractors": ["NFV","VLAN","VPN"
    ]
  },
  {"term":"NTP","meaning":"ネットワーク上の機器の時刻を正しい標準時刻に同期させるプロトコル","aliases": ["Network Time Protocol"
    ],"distractors": ["SNMP","SMTP","DNS"
    ]
  },
  {"term":"SNMP","meaning":"ネットワーク上の機器（ルータやスイッチ等）をネットワーク経由で監視・制御するプロトコル","aliases": ["Simple Network Management Protocol"
    ],"distractors": ["NTP","SMTP","DHCP"
    ]
  },
  {"term":"Wi-Fi 6","meaning":"IEEE 802.11ax規格に基づく高速かつ混雑に強い最新世代の無線LAN規格","aliases": ["IEEE 802.11ax"
    ],"distractors": ["WPA3","Bluetooth","5G"
    ]
  },
  {"term":"WPA3","meaning":"WPA2の後継としてセキュリティがさらに強化された無線LAN暗号化規格","aliases": ["Wi-Fi Protected Access 3"
    ],"distractors": ["WPA2","WEP","MACアドレスフィルタリング"
    ]
  }
];

window.TERM_BANK["ストラテジ・ITマネジメント"] = [
  {"term":"PMBOK","meaning":"プロジェクトマネジメントの知識体系をまとめた世界的な標準フレームワーク","aliases": ["Project Management Body of Knowledge"
    ],"distractors": ["ITIL","SLA","Agile"
    ]
  },
  {"term":"WBS","meaning":"プロジェクトの作業を細かい構成要素に分解して階層的に構造化した構成図","aliases": ["Work Breakdown Structure"
    ],"distractors": ["ガントチャート","アローダイアグラム","CPM"
    ]
  },
  {"term":"ガントチャート","meaning":"作業項目とスケジュールを横棒グラフで示し進捗状況を視覚的に管理する図表","aliases": ["Gantt Chart"
    ],"distractors": ["WBS","アローダイアグラム","マイルストーン"
    ]
  },
  {"term":"アローダイアグラム","meaning":"作業の相互関係や順序を矢印で表し全体日程を管理するネットワーク図","aliases": ["PERT図"
    ],"distractors": ["ガントチャート","WBS","パレート図"
    ]
  },
  {"term":"クリティカルパス","meaning":"アローダイアグラムにおいて全工程の遅延に直結する最も所要時間が長い経路","aliases": ["Critical Path"
    ],"distractors": ["WBS","スラック","マイルストーン"
    ]
  },
  {"term":"マイルストーン","meaning":"プロジェクトの節目や重要な完了目標地点を示すポイント","aliases": ["Milestone"
    ],"distractors": ["ベースライン","クリティカルパス","WBS"
    ]
  },
  {"term":"ステークホルダー","meaning":"プロジェクトの成果や進行に利害関係を持つすべての個人・組織","aliases": ["Stakeholder"
    ],"distractors": ["プロジェクトスポンサー","PMO","ベンダー"
    ]
  },
  {"term":"アジャイル開発","meaning":"短いサイクルで開発・リリースを繰り返し変化に柔軟に対応する開発手法","aliases": ["Agile Development"
    ],"distractors": ["ウォーターフォール開発","PMBOK","DevOps"
    ]
  },
  {"term":"ITIL","meaning":"ITサービスマネジメントの成功事例（ベストプラクティス）をまとめたガイドライン体系","aliases": ["Information Technology Infrastructure Library"
    ],"distractors": ["SLA","PMBOK","ISMS"
    ]
  },
  {"term":"SLA","meaning":"ITサービスの提供者と顧客の間でサービス品質や内容に関して合意した契約・定義書","aliases": ["Service Level Agreement"
    ],"distractors": ["SLM","OLA","KPI"
    ]
  },
  {"term":"SLM","meaning":"SLAに基づきサービスの提供状況を測定・評価し品質の維持・向上を図る活動全般","aliases": ["Service Level Management"
    ],"distractors": ["SLA","ITIL","KPI"
    ]
  },
  {"term":"サービスデスク","meaning":"利用者からの問い合わせやインシデント報告を単一の窓口として一括受付・対応する組織機能","aliases": ["Service Desk"
    ],"distractors": ["ヘルプデスク","エスカレーション","インシデント管理"
    ]
  },
  {"term":"インシデント管理","meaning":"サービスの正常な稼働を迅速に復旧させビジネスへの悪影響を最小限に抑える活動","aliases": ["Incident Management"
    ],"distractors": ["問題管理","変更管理","リリース管理"
    ]
  },
  {"term":"問題管理","meaning":"インシデントの根本原因を究明し再発防止策を策定する活動","aliases": ["Problem Management"
    ],"distractors": ["インシデント管理","変更管理","構成管理"
    ]
  },
  {"term":"変更管理","meaning":"システムの修正や追加などの変更要求を評価・承認しリスクや混乱を最小限に抑える活動","aliases": ["Change Management"
    ],"distractors": ["構成管理","リリース管理","問題管理"
    ]
  },
  {"term":"構成管理","meaning":"ITサービスを構成するハードウェア、ソフト、文書等の構成品目を正確に把握・記録する活動","aliases": ["Configuration Management"
    ],"distractors": ["変更管理","資産管理","リリース管理"
    ]
  },
  {"term":"RTO","meaning":"業務やシステムが中断してから目標レベルまで復旧させるまでの目標時間","aliases": ["Recovery Time Objective"
    ],"distractors": ["RPO","RLO","MTBF"
    ]
  },
  {"term":"RPO","meaning":"障害発生時に許容できるデータ損失の範囲を示す過去の目標復旧地点","aliases": ["Recovery Point Objective"
    ],"distractors": ["RTO","RLO","MTTR"
    ]
  },
  {"term":"システム監査","meaning":"情報システムリスクに対応したコントロールの整備・運用状況を独立した第三者が検証・評価する活動","aliases": ["Information System Audit"
    ],"distractors": ["情報セキュリティ監査","内部統制","CSA"
    ]
  },
  {"term":"監査の独立性","meaning":"監査人が被監査部門から組織的・実質的に独立した立場で公正に判断を行う原則","aliases": ["Independence of Auditor"
    ],"distractors": ["監査の客観性","職務分掌","CSA"
    ]
  },
  {"term":"監査調書","meaning":"監査人が実施した監査手続や収集した証拠、判断結果などを記録・作成した文書","aliases": ["Audit Working Papers"
    ],"distractors": ["監査報告書","監査計画書","内部統制報告書"
    ]
  },
  {"term":"監査報告書","meaning":"監査結果や指摘事項、改善勧告などを総合的に取りまとめ依頼者に提出する報告文書","aliases": ["Audit Report"
    ],"distractors": ["監査調書","監査手続書","改善計画書"
    ]
  },
  {"term":"職務分掌","meaning":"承認・実行・記録などの権限を異なる担当者に分散させ相互牽制を効かせる内部統制の手法","aliases": ["Segregation of Duties"
    ],"distractors": ["最小権限の原則","CSA","モニタリング"
    ]
  },
  {"term":"内部統制","meaning":"業務の有効性・効率性、財務報告の信頼性、法令遵守、資産の保全を達成するために企業内部で整備する仕組み","aliases": ["Internal Control"
    ],"distractors": ["ガバナンス","コンプライアンス","システム監査"
    ]
  },
  {"term":"EA","meaning":"組織の全体構造（業務・データ・適用処理・技術）を整理・モデル化しシステム全体を最適化する手法","aliases": ["Enterprise Architecture"
    ],"distractors": ["SoR","SoE","BPR"
    ]
  },
  {"term":"SoR","meaning":"基幹業務など正確性やデータ整合性が最優先される基幹系システム群","aliases": ["Systems of Record"
    ],"distractors": ["SoE","EA","DX"
    ]
  },
  {"term":"SoE","meaning":"顧客やユーザーとの繋がりの強化や体験価値の向上を目指すフロントエンドシステム群","aliases": ["Systems of Engagement"
    ],"distractors": ["SoR","EA","BPR"
    ]
  },
  {"term":"BPR","meaning":"業務プロセスを抜本的に再設計・再構築し効率や品質を大幅に向上させる手法","aliases": ["Business Process Reengineering"
    ],"distractors": ["RPA","BPM","DX"
    ]
  },
  {"term":"RPA","meaning":"定型的な事務作業をソフトウェアロボットにより自動化する技術","aliases": ["Robotic Process Automation"
    ],"distractors": ["BPR","チャットボット","BYOD"
    ]
  },
  {"term":"BYOD","meaning":"従業員が所有する個人用のスマートフォンやPCを組織の許可を得て業務に利用すること","aliases": ["Bring Your Own Device"
    ],"distractors": ["シャドーIT","MDM","テレワーク"
    ]
  },
  {"term":"SaaS","meaning":"ソフトウェアの機能をネットワーク経由でサービスとして提供するクラウドモデル","aliases": ["Software as a Service"
    ],"distractors": ["PaaS","IaaS","ASP"
    ]
  },
  {"term":"PaaS","meaning":"アプリケーションの実行環境や開発プラットフォームをネットワーク経由で提供するサービス","aliases": ["Platform as a Service"
    ],"distractors": ["SaaS","IaaS","DaaS"
    ]
  },
  {"term":"IaaS","meaning":"仮想サーバやストレージ、ネットワーク等のインフラ資源をインターネット経由で提供するサービス","aliases": ["Infrastructure as a Service"
    ],"distractors": ["SaaS","PaaS","CaaS"
    ]
  },
  {"term":"要件定義","meaning":"システム開発において利害関係者のニーズを整理し実装すべき機能や性能を明確化する工程","aliases": ["Requirements Definition"
    ],"distractors": ["RFP","基本設計","業務モデル"
    ]
  },
  {"term":"機能要件","meaning":"システムが提供すべき具体的な業務処理やデータ入力・出力等の機能に関する要件","aliases": ["Functional Requirements"
    ],"distractors": ["非機能要件","セキュリティ要件","要件定義"
    ]
  },
  {"term":"非機能要件","meaning":"処理性能、可用性、拡張性、セキュリティなど機能面以外の品質に関する要件","aliases": ["Non-functional Requirements"
    ],"distractors": ["機能要件","業務要件","要求仕様"
    ]
  },
  {"term":"RFI","meaning":"システム導入の検討にあたりベンダーに対して技術情報や製品情報の提供を依頼する文書","aliases": ["Request For Information"
    ],"distractors": ["RFP","RFQ","SLA"
    ]
  },
  {"term":"RFP","meaning":"発注元がベンダーに対して具体的なシステム提案および見積もりの提出を依頼する文書","aliases": ["Request For Proposal"
    ],"distractors": ["RFP","RFQ","SLA"
    ]
  },
  {"term":"PDCA","meaning":"Plan(計画)・Do(実行)・Check(評価)・Action(改善)のサイクルを回して業務を継続的に改善する手法","aliases": ["PDCA Cycle"
    ],"distractors": ["OODA","BCP","QC7つ道具"
    ]
  },
  {"term":"OODAループ","meaning":"Observe(観察)・Orient(情勢判断)・Decide(意思決定)・Act(実行)を迅速に回す意思決定フレームワーク","aliases": ["OODA Loop"
    ],"distractors": ["PDCA","BCP","SWOT"
    ]
  },
  {"term":"BCP","meaning":"災害やテロなどの緊急事態において事業を継続・早期復旧させるための計画","aliases": ["Business Continuity Plan"
    ],"distractors": ["BCM","BIA","DR"
    ]
  },
  {"term":"BCM","meaning":"BCPの策定から運用・教育・訓練・見直しまでを継続的に行う事業継続管理活動","aliases": ["Business Continuity Management"
    ],"distractors": ["BCP","BIA","MOU"
    ]
  },
  {"term":"DX","meaning":"デジタル技術を活用してビジネスモデルや組織を変革し競争上の優位性を確立すること","aliases": ["Digital Transformation"
    ],"distractors": ["BPR","RPA","Society 5.0"
    ]
  },
  {"term":"損益分岐点","meaning":"売上高と総費用が等しくなり損益がゼロ（プラスマイナスゼロ）になる売上規模","aliases": ["Break-even Point"
    ],"distractors": ["固定費","変動費","営業利益"
    ]
  },
  {"term":"ROI","meaning":"投資額に対してどれだけの利益や効果が得られたかを示す費用対効果の指標（利益 / 投資額）","aliases": ["Return On Investment"
    ],"distractors": ["ROA","ROE","KPI"
    ]
  }
];

window.TERM_BANK["セキュリティ実装技術"] = [
  {"term":"CVSS","meaning":"情報システムの脆弱性の深刻度を定量的に評価する共通脆弱性評価システム","aliases": ["Common Vulnerability Scoring System"
    ],"distractors": ["CVE","CWE","SBOM"
    ]
  },
  {"term":"CVE","meaning":"共通脆弱性識別子。個々の脆弱性に付与される固有の識別子","aliases": ["Common Vulnerabilities and Exposures"
    ],"distractors": ["CVSS","CWE","CC"
    ]
  },
  {"term":"CWE","meaning":"共通脆弱性タイプ一覧。脆弱性の種類や要因を分類・識別する体系","aliases": ["Common Weakness Enumeration"
    ],"distractors": ["CVSS","CVE","CAPEC"
    ]
  },
  {"term":"脆弱性診断","meaning":"システムやネットワークにセキュリティ上の欠陥が存在しないかを調査・検知するツールや手動の評価","aliases": ["Vulnerability Assessment"
    ],"distractors": ["ペネトレーションテスト","デジタルフォレンジックス","ログ管理"
    ]
  },
  {"term":"ペネトレーションテスト","meaning":"実際のサイバー攻撃の手口を用いてシステムに侵入を試み防御態勢の有効性を検証するテスト","aliases": ["侵入テスト","Pen Test"
    ],"distractors": ["脆弱性診断","レッドチーム演習","クリアデスク"
    ]
  },
  {"term":"WORM","meaning":"一度書き込んだデータの消去や改ざんができず読み出しのみを許可する記憶媒体の機能","aliases": ["Write Once Read Many"
    ],"distractors": ["3-2-1ルール","暗号化消去","データマスキング"
    ]
  },
  {"term":"パターンマッチング法","meaning":"既知のマルウェアの特徴的なデータパターン（シグネチャ）と照合して検出する手法","aliases": ["シグネチャ検索"
    ],"distractors": ["ビヘイビア法","ヒューリスティック法","サンドボックス"
    ]
  },
  {"term":"ビヘイビア法","meaning":"プログラムを実行させた際の動作や挙動を監視して悪意のある行為を検知する手法","aliases": ["振る舞い検知"
    ],"distractors": ["パターンマッチング法","ヒューリスティック法","許可リスト"
    ]
  },
  {"term":"ヒューリスティック法","meaning":"未知のマルウェアを検出するため、コードの特徴やアルゴリズムの類似性から危険度を判定する手法","aliases": ["Heuristic Detection"
    ],"distractors": ["パターンマッチング法","ビヘイビア法","WAF"
    ]
  },
  {"term":"サンドボックス","meaning":"外部から受け取ったプログラムを隔離された安全な仮想環境内で動作させて安全性を検証する技術","aliases": ["Sandbox"
    ],"distractors": ["ハニーポット","プロキシ","DMZ"
    ]
  },
  {"term":"ハニーポット","meaning":"意図的に隙を持たせたダミーのシステムを設置し攻撃者の手法や挙動を分析・研究する仕組み","aliases": ["Honeypot"
    ],"distractors": ["サンドボックス","プロキシ","WAF"
    ]
  },
  {"term":"EDR","meaning":"エンドポイント（PCやサーバ）での挙動を継続的に監視しインシデントの検知と迅速な対応を支援するソフトウェア","aliases": ["Endpoint Detection and Response"
    ],"distractors": ["EPP","SIEM","DLP"
    ]
  },
  {"term":"EPP","meaning":"エンドポイント（PCや端末）をマルウェア感染から未然に防ぐための従来のセキュリティ対策ソフト","aliases": ["Endpoint Protection Platform"
    ],"distractors": ["EDR","SIEM","SOC"
    ]
  },
  {"term":"DLP","meaning":"機密情報の送信や不正な持ち出しを検知・遮断してデータ漏えいを防ぐシステム","aliases": ["Data Loss Prevention"
    ],"distractors": ["EDR","SIEM","UTM"
    ]
  },
  {"term":"SIEM","meaning":"各種機器やシステムのログを一元的に集約・分析しセキュリティ上の脅威を統合的に検知する仕組み","aliases": ["Security Information and Event Management"
    ],"distractors": ["EDR","DLP","SOC"
    ]
  },
  {"term":"SOAR","meaning":"セキュリティ運用の分析やインシデント対応のプロセスを自動化・効率化する技術","aliases": ["Security Orchestration, Automation and Response"
    ],"distractors": ["SIEM","SOC","CSIRT"
    ]
  },
  {"term":"SOC","meaning":"24時間365日体制でネットワークや機器のセキュリティ監視と分析を行う専門組織","aliases": ["Security Operations Center"
    ],"distractors": ["CSIRT","NISC","SIEM"
    ]
  },
  {"term":"WAF","meaning":"Webアプリケーションへの通信を監視しSQLインジェクションやXSSなどの攻撃を防ぐファイアウォール","aliases": ["Web Application Firewall"
    ],"distractors": ["IDS","IPS","UTM"
    ]
  },
  {"term":"IDS","meaning":"ネットワークやホストへの不正侵入や攻撃を検知して管理者に通知するシステム","aliases": ["Intrusion Detection System"
    ],"distractors": ["IPS","WAF","UTM"
    ]
  },
  {"term":"IPS","meaning":"不正侵入や攻撃を検知するだけでなく通信をリアルタイムに自動遮断するシステム","aliases": ["Intrusion Prevention System"
    ],"distractors": ["IDS","WAF","SIEM"
    ]
  },
  {"term":"UTM","meaning":"ファイアウォール、VPN、アンチウイルス、Webフィルタリングなど複数のセキュリティ機能を1台に集約した製品","aliases": ["統合脅威管理"
    ],"distractors": ["WAF","SIEM","DMZ"
    ]
  },
  {"term":"DMZ","meaning":"外部のインターネットと内部のLANの間に配置されWebサーバなどを設置する隔離されたネットワーク領域","aliases": ["非武装地帯"
    ],"distractors": ["検疫ネットワーク","VLAN","VPN"
    ]
  },
  {"term":"IPsec","meaning":"IPパケット単位で暗号化と認証を行いIPネットワーク上で安全な通信を実現するプロトコル","aliases": ["IP Security"
    ],"distractors": ["TLS","SSH","HTTPS"
    ]
  },
  {"term":"TLS","meaning":"Webブラウザとサーバ間などでデータを暗号化し通信の盗聴や改ざんを防ぐプロトコル","aliases": ["Transport Layer Security"
    ],"distractors": ["IPsec","SSH","WPA3"
    ]
  },
  {"term":"SPF","meaning":"送信元DNSサーバのIPアドレス情報を利用してメール送信元のなりすましを検証するドメイン認証技術","aliases": ["Sender Policy Framework"
    ],"distractors": ["DKIM","DMARC","SMTP-AUTH"
    ]
  },
  {"term":"DKIM","meaning":"送信側がメールに付与した電子署名を受信側が検証することで偽装や改ざんを検知する認証技術","aliases": ["DomainKeys Identified Mail"
    ],"distractors": ["SPF","DMARC","OP25B"
    ]
  },
  {"term":"DMARC","meaning":"SPFやDKIMの検証結果に基づき認証失敗メールの処理方法（拒否・隔離等）を指定する仕組み","aliases": ["DMARC"
    ],"distractors": ["SPF","DKIM","SMTP-AUTH"
    ]
  },
  {"term":"DNSSEC","meaning":"DNS応答データにデジタル署名を付与することでドメイン情報の改ざんや偽装を防ぐ拡張技術","aliases": ["DNS Security Extensions"
    ],"distractors": ["DNSキャッシュポイズニング","DoH","SPF"
    ]
  },
  {"term":"SAMBA","meaning":"LinuxなどのOSでWindowsのファイル共有やプリンタ共有機能を提供するオープンソースソフト","aliases": ["Samba"
    ],"distractors": ["NFS","SMB","FTP"
    ]
  }
];

window.TERM_BANK["法務・コンプライアンス"] = [
  {"term":"著作権法","meaning":"思想や感情を創作的に表現した著作物と著作者の権利を保護する法律","aliases": ["Copyright Act"
    ],"distractors": ["産業財産権法","不正競争防止法","個人情報保護法"
    ]
  },
  {"term":"著作者人格権","meaning":"公表権・氏名表示権・同一性保持権など著作者の人格的利益を保護する権利（譲渡不可）","aliases": ["Moral Rights of Author"
    ],"distractors": ["著作権（財産権）","著作隣接権","特許権"
    ]
  },
  {"term":"著作権（財産権）","meaning":"複製権や公衆送信権など著作物の利用を許諾・制限できる財産的な権利（譲渡可能）","aliases": ["Economic Rights of Author"
    ],"distractors": ["著作者人格権","意匠権","商標権"
    ]
  },
  {"term":"産業財産権","meaning":"特許権、実用新案権、意匠権、商標権の4つの総称。特許庁に出願し登録することで独占的権利が得られる","aliases": ["Industrial Property Rights"
    ],"distractors": ["著作権","営業秘密","著作隣接権"
    ]
  },
  {"term":"特許権","meaning":"自然法則を利用した高度な技術的思想の創作（発明）を独占的に利用できる権利（保護期間原則20年）","aliases": ["Patent Right"
    ],"distractors": ["実用新案権","意匠権","商標権"
    ]
  },
  {"term":"実用新案権","meaning":"物品の形状・構造・組み合わせに関する考案を保護する権利（保護期間10年）","aliases": ["Utility Model Right"
    ],"distractors": ["特許権","意匠権","商標権"
    ]
  },
  {"term":"意匠権","meaning":"物品や美観を有するデザイン（形状・模様・色彩）の創作を保護する権利","aliases": ["Design Right"
    ],"distractors": ["特許権","実用新案権","商標権"
    ]
  },
  {"term":"商標権","meaning":"自社の取り扱う商品やサービスを他社と区別するためのマークやネーミングを保護する権利（更新可能）","aliases": ["Trademark Right"
    ],"distractors": ["意匠権","特許権","著作権"
    ]
  },
  {"term":"不正競争防止法","meaning":"事業者間の公正な競争を守るため、営業秘密の侵害や偽装表示などの不正行為を規制する法律","aliases": ["Unfair Competition Prevention Act"
    ],"distractors": ["独占禁止法","商法","著作権法"
    ]
  },
  {"term":"営業秘密","meaning":"不正競争防止法で保護される「秘密管理性」「有用性」「非公知性」の3要件を満たした技術・事業情報","aliases": ["Trade Secret"
    ],"distractors": ["個人情報","特許情報","オープンデータ"
    ]
  },
  {"term":"不正アクセス禁止法","meaning":"アクセス制御されたコンピュータへの無断ログインやパスワードの不正提供等を処罰する法律","aliases": ["Unauthorized Computer Access Act"
    ],"distractors": ["サイバーセキュリティ基本法","個人情報保護法","電子署名法"
    ]
  },
  {"term":"個人情報保護法","meaning":"個人の権利や利益を保護するために個人情報の適正な取り扱いについて定めた法律","aliases": ["APPI"
    ],"distractors": ["マイナンバー法","GDPR","JIS Q 15001"
    ]
  },
  {"term":"要配慮個人情報","meaning":"人種、病歴、犯罪歴など不当な差別を生じないよう特に厳重な配慮を要する個人情報。","aliases": ["Special Care-required Personal Information"
    ],"distractors": ["特定個人情報","匿名加工情報","仮名加工情報"
    ]
  },
  {"term":"匿名加工情報","meaning":"特定の個人を識別できず、かつ復元もできないように加工したデータ。","aliases": ["Anonymized Information"
    ],"distractors": ["仮名加工情報","要配慮個人情報","特定個人情報"
    ]
  },
  {"term":"仮名加工情報","meaning":"他の情報と照合しない限り特定個人を識別できないよう加工した情報。","aliases": ["Pseudonymized Information"
    ],"distractors": ["匿名加工情報","要配慮個人情報","営業秘密"
    ]
  },
  {"term":"特定個人情報","meaning":"個人番号（マイナンバー）をその内容に含む個人情報","aliases": ["Specified Personal Information"
    ],"distractors": ["要配慮個人情報","匿名加工情報","仮名加工情報"
    ]
  },
  {"term":"GDPR","meaning":"EU域内の個人データ保護と移転に関する厳格な基準を定めた規則","aliases": ["一般データ保護規則"
    ],"distractors": ["OECDプライバシーガイドライン","JIS Q 15001","Pマーク"
    ]
  },
  {"term":"労働者派遣法","meaning":"派遣元と雇用関係にあり、派遣先の指揮命令に従って業務を行う労働形態を定めた法律。","aliases": ["Worker Dispatch Act"
    ],"distractors": ["労働基準法","請負契約","準委任契約"
    ]
  },
  {"term":"請負契約","meaning":"仕事の完成を約束し、成果物に対して報酬が支払われる契約。","aliases": ["Contract Work"
    ],"distractors": ["準委任契約","派遣契約","雇用契約"
    ]
  },
  {"term":"準委任契約","meaning":"仕事の完成義務は負わず、善管注意義務に基づく業務遂行自体に対して報酬が支払われる契約。","aliases": ["Quasi-mandate Contract"
    ],"distractors": ["請負契約","派遣契約","雇用契約"
    ]
  },
  {"term":"偽装請負","meaning":"契約上は請負や準委任でありながら、実質的には発注者が労働者に直接指揮命令を行っている違法状態","aliases": ["Disguised Employment Contract"
    ],"distractors": ["二重派遣","労働者派遣","出向"
    ]
  },
  {"term":"コンプライアンス","meaning":"法令、社内ルール、企業倫理、社会規範などを遵守して企業活動を行うこと","aliases": ["法令順守"
    ],"distractors": ["ガバナンス","リスクマネジメント","CSR"
    ]
  },
  {"term":"サイバーセキュリティ基本法","meaning":"日本のサイバーセキュリティに関する施策の基本理念や国の責務を定めた法律","aliases": ["Basic Act on Cybersecurity"
    ],"distractors": ["不正アクセス禁止法","個人情報保護法","IT基本法"
    ]
  },
  {"term":"プロバイダ責任制限法","meaning":"ネット上の誹謗中傷や権利侵害に対するプロバイダ等の損害賠償責任の範囲と発信者情報開示を定めた法律","aliases": ["Provider Liability Limitation Act"
    ],"distractors": ["電気通信事業法","電子商取引及び情報財取引等に関する準則","著作権法"
    ]
  },
  {"term":"電子署名法","meaning":"電子署名が手書き署名や押印と同等の法的効力を有すること等を定めた法律","aliases": ["Electronic Signature Act"
    ],"distractors": ["電子帳簿保存法","IT基本法","認証業務法"
    ]
  },
  {"term":"マイナンバー法","meaning":"行政手続きにおける特定個人（マイナンバー）の利用や厳重な管理方針を定めた法律。","aliases": ["番号法"
    ],"distractors": ["個人情報保護法","不正アクセス禁止法","電子署名法"
    ]
  },
  {"term":"公益通報者保護法","meaning":"組織内部の不正行為を通報した労働者が解雇等の不利益を被らないよう保護する法律。","aliases": ["Whistleblower Protection Act"
    ],"distractors": ["労働者派遣法","不正競争防止法","プロバイダ責任制限法"
    ]
  },
  {"term":"フリーランス新法","meaning":"個人事業主（フリーランス）との取引適正化や就業環境の整備を義務付ける法律。","aliases": ["特定受託事業者に係る取引の適正化等に関する法律"
    ],"distractors": ["労働者派遣法","下請法","独占禁止法"
    ]
  }
];
