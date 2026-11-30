import { Header } from '@/components/Header/Header';
import { Title } from '@/components/Title/Title';
import styles from '@/screens/Mypage/Terms.module.css';
import { useScreen } from '@/contexts/ScreenContext';

export default function Terms() {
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
          title={"利用規約"}
          type={"none"}
          text={"最終更新日：2026年6月14日"}
        />


        <div className={`${styles.content} ${styles.scrollContent}`}>

           <section className={styles.policySection}>
              <div className={styles.sectionTitle}>
                <span>第1条</span>
                <h2>サービスについて</h2>
              </div>

              <p>
                「飯どこ！」は、ユーザーの現在地や指定した
                条件をもとに、飲食店を探すためのサービスです。
                本サービスは、スマートフォン等の端末から
                ご利用いただけます。
              </p>
            </section>

            <section className={styles.policySection}>
              <div className={styles.sectionTitle}>
                <span>第2条</span>
                <h2>利用について</h2>
              </div>

              <p>
                ユーザーは、本規約に従い、本サービスを利用する
                ものとします。
              </p>

              <p>
                本サービスの利用にあたっては、法令および
                公序良俗に反する行為をしてはなりません。
              </p>
            </section>

            <section className={styles.policySection}>
              <div className={styles.sectionTitle}>
                <span>第3条</span>
                <h2>禁止事項</h2>
              </div>

              <p>
                ユーザーは、以下の行為をしてはなりません。
              </p>

              <ul>
                <li>法令に違反する行為</li>
                <li>他のユーザーや第三者の権利を侵害する行為</li>
                <li>虚偽の情報を登録する行為</li>
                <li>本サービスの運営を妨害する行為</li>
                <li>その他、当社が不適切と判断する行為</li>
              </ul>
            </section>

            <section className={styles.policySection}>
              <div className={styles.sectionTitle}>
                <span>第4条</span>
                <h2>サービスの変更・停止</h2>
              </div>

              <p>
                当社は、ユーザーへの事前の通知なく、
                本サービスの内容を変更、追加、停止または
                終了することがあります。
              </p>
            </section>

            <section className={styles.policySection}>
              <div className={styles.sectionTitle}>
                <span>第5条</span>
                <h2>免責事項</h2>
              </div>

              <p>
                本サービスで提供される飲食店情報について、
                その正確性、完全性、最新性を保証するものでは
                ありません。
              </p>

              <p>
                実際の営業時間や営業状況については、
                各店舗へご確認ください。
              </p>
            </section>

            <section className={styles.policySection}>
              <div className={styles.sectionTitle}>
                <span>第6条</span>
                <h2>規約の変更</h2>
              </div>

              <p>
                当社は、必要に応じて本規約を変更することが
                あります。
              </p>

              <p>
                変更後の規約は、本サービス上に掲載した時点から
                適用されるものとします。
              </p>
            </section>

            <p className={styles.footerText}>
              以上
            </p>

        </div>
      </div>
    </div>
  );
}