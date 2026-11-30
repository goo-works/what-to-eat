import { Header } from '@/components/Header/Header';
import { Title } from '@/components/Title/Title';
import styles from '@/screens/Mypage/PrivacyPolicy.module.css';
import { useScreen } from '@/contexts/ScreenContext';
import { Icon } from '@/components/Icon';

export default function PrivacyPolicy() {
  const { setScreen } = useScreen();

  return (
    <div className={styles.root}>

      <Header
        color="orange"
        button="none"
        backButton={true}
        backButtonAction={() => setScreen('mypage')}
      />

      <div className="mainContent">

        <Title
          title={"プライバシーポリシー"}
          type={"none"}
          text={"最終更新日：2026年6月14日"}
        />

        <div className={styles.content}>

          <p className={styles.intro}>
            「飯どこ！」では、ユーザーの大切な情報を適切に
            管理し、安心してご利用いただけるよう
            プライバシーポリシーを定めています。
          </p>

          <div className="animatedContent">

              <div className={styles.scrollContent}>

                <section className={styles.policySection}>
                  <h2>
                    <span>1.</span>
                    取得する情報
                  </h2>

                  <p className={styles.description}>
                    当サービスでは、以下の情報を取得・保存する
                    場合があります。
                  </p>

                  <div className={styles.dataList}>

                    <div className={styles.dataItem}>
                      <div className={styles.icon}>
                        <Icon type={"pin"} />
                      </div>

                      <div>
                        <h3>位置情報</h3>
                        <p>
                          お近くの飲食店を検索するために
                          使用します。
                        </p>
                      </div>
                    </div>

                    <div className={styles.dataItem}>
                      <div className={styles.icon}>
                        <Icon type={"mail"} />
                      </div>

                      <div>
                        <h3>メールアドレス</h3>
                        <p>
                          アカウントの認証・管理のために
                          使用します。
                        </p>
                      </div>
                    </div>

                    <div className={styles.dataItem}>
                      <div className={styles.icon}>
                        <Icon type={"heart"} />
                      </div>

                      <div>
                        <h3>お気に入り情報</h3>
                        <p>
                          ユーザーが保存した店舗を保持する
                          ために使用します。
                        </p>
                      </div>
                    </div>

                    <div className={styles.dataItem}>
                      <div className={styles.icon}>
                        <Icon type={"history"} />
                      </div>

                      <div>
                        <h3>スワイプ履歴</h3>
                        <p>
                          過去の利用内容を保存するために
                          使用します。
                        </p>
                      </div>
                    </div>

                  </div>
                </section>

                <section className={styles.policySection}>
                  <h2>
                    <span>2.</span>
                    情報の利用目的
                  </h2>

                  <p className={styles.description}>
                    取得した情報は、以下の目的で利用します。
                  </p>

                  <ul>
                    <li>サービスの提供・改善</li>
                    <li>ユーザーサポート</li>
                    <li>不正利用の防止</li>
                    <li>その他、上記に付随する目的</li>
                  </ul>
                </section>

                <section className={styles.policySection}>
                  <h2>
                    <span>3.</span>
                    情報の管理
                  </h2>

                  <p className={styles.description}>
                    取得した情報は、適切な方法で管理し、
                    不正アクセスや情報漏えいの防止に努めます。
                  </p>
                </section>

                <section className={styles.policySection}>
                  <h2>
                    <span>4.</span>
                    第三者への提供
                  </h2>

                  <p className={styles.description}>
                    法令に基づく場合を除き、ユーザーの同意なく
                    個人情報を第三者へ提供することはありません。
                  </p>
                </section>

                <section className={styles.policySection}>
                  <h2>
                    <span>5.</span>
                    お問い合わせ
                  </h2>

                  <p className={styles.description}>
                    本ポリシーに関するお問い合わせは、
                    サービス運営者までご連絡ください。
                  </p>
                </section>

              </div>

          </div>

        </div>
      </div>
    </div>
  );
}