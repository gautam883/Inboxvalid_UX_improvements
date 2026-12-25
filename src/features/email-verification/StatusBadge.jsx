import Icon from '../../components/Icon.jsx';

export default function StatusBadge({ status }) {
  return <span className="status" data-status={status.toLowerCase()}><Icon name="mail" />{status}</span>;
}
