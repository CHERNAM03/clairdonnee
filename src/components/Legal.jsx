import { EDITEUR as E, MAJ } from '../legal.js'
import { SITE } from '../data.js'

// Les valeurs encore entre crochets sont surlignées pour ne pas être oubliées.
const V = ({ children }) => (children.startsWith('[') ? <mark className="todo">{children}</mark> : <>{children}</>)

export function MentionsLegales() {
  return (
    <section className="page">
      <a href="#top">← Retour à l'accueil</a>
      <h1>Mentions légales</h1>
      <p className="mut">Dernière mise à jour : {MAJ}</p>

      <h2>Éditeur du site</h2>
      <p>{SITE.nom} est édité par <V>{E.denomination}</V>, <V>{E.forme}</V>.<br />
        Adresse : <V>{E.adresse}</V><br />
        SIRET : <V>{E.siret}</V><br />
        Capital social : <V>{E.capital}</V><br />
        TVA intracommunautaire : <V>{E.tva}</V><br />
        E-mail : <V>{E.email}</V><br />
        Téléphone : <V>{E.telephone}</V></p>

      <h2>Directeur de la publication</h2>
      <p><V>{E.directeur}</V></p>

      <h2>Hébergeur</h2>
      <p>Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis. Site : vercel.com.</p>

      <h2>Propriété intellectuelle</h2>
      <p>Les textes, graphismes et éléments de ce site sont la propriété de l'éditeur, sauf mention contraire. Toute reproduction sans autorisation écrite est interdite.</p>

      <h2>Responsabilité</h2>
      <p>Les contenus de la rubrique Ressources ont une visée informative. L'éditeur s'efforce de les tenir à jour mais ne garantit pas leur exhaustivité. Les liens vers d'autres sites sont fournis à titre d'information.</p>

      <h2>Données personnelles</h2>
      <p>Le traitement de vos données est décrit dans la <a href="#/confidentialite">politique de confidentialité</a>.</p>
    </section>
  )
}

export function Confidentialite() {
  return (
    <section className="page">
      <a href="#top">← Retour à l'accueil</a>
      <h1>Politique de confidentialité</h1>
      <p className="mut">Dernière mise à jour : {MAJ}</p>

      <h2>Qui est responsable de vos données ?</h2>
      <p><V>{E.denomination}</V>, <V>{E.adresse}</V>. Contact : <V>{E.email}</V>.</p>

      <h2>Quelles données collectons-nous ?</h2>
      <p>Uniquement celles que vous saisissez dans le formulaire de contact : nom, adresse e-mail, type de besoin et message. Ne mentionnez pas de données sensibles (santé, opinions, etc.) dans votre message.</p>

      <h2>Pourquoi et sur quelle base ?</h2>
      <p>Ces données servent à répondre à votre demande et, si vous le souhaitez, à préparer une proposition. Elles sont traitées sur la base de votre consentement, que vous donnez en cochant la case du formulaire, et des mesures précontractuelles prises à votre demande. Elles ne sont ni vendues ni utilisées pour de la prospection sans votre accord.</p>

      <h2>Combien de temps les conservons-nous ?</h2>
      <p>Pendant la durée nécessaire au traitement de votre demande, puis au maximum 3 ans après le dernier échange. En cas de contrat, les durées légales de conservation s'appliquent.</p>

      <h2>Qui y a accès ?</h2>
      <p>L'éditeur du site, ainsi que ses prestataires techniques : Vercel (hébergement du site) et Resend (acheminement du message par e-mail). Ces prestataires peuvent traiter des données hors de l'Union européenne, notamment aux États-Unis, avec les garanties prévues par le RGPD (par exemple des clauses contractuelles types).</p>

      <h2>Cookies et contenus externes</h2>
      <p>Ce site ne dépose aucun cookie de mesure d'audience ni de publicité. Les polices de caractères sont chargées depuis les serveurs de Google Fonts, ce qui transmet votre adresse IP à Google.</p>

      <h2>Vos droits</h2>
      <p>Vous pouvez demander l'accès, la rectification ou l'effacement de vos données, la limitation ou l'opposition à leur traitement, et retirer votre consentement à tout moment, en écrivant à <V>{E.email}</V>. Si vous estimez que vos droits ne sont pas respectés, vous pouvez saisir la CNIL (cnil.fr).</p>
    </section>
  )
}
