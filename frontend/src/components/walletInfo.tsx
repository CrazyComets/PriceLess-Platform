import { useCurrentAccount } from "@mysten/dapp-kit";

export default function WalletInfo() {
  const account = useCurrentAccount();

  if (!account) return <div>Not connected</div>;

  return (
    <div>
      <p>Connected: <span className="font-mono">{account.address}</span></p>
    </div>
  );
}
