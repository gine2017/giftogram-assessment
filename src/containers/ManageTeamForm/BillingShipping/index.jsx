import { useState, useMemo } from "react";
import Section from "../../../components/Section";
import Subsection from "../../../components/Subsection";
import FieldRow from "../../../components/FieldRow";
import Select from "../../../components/Select";
import Toggle from "../../../components/Toggle";
import Alert from "../../../components/Alert";
import SectionDetails from "@/components/SectionDetails";

const ADDRESSES = [
  { id: "a-1", label: "HQ – 100 Main St, Springfield" },
  { id: "a-2", label: "NYC Office – 200 Broadway" },
  { id: "a-3", label: "LA Office – 300 Sunset Blvd" },
];

export default function BillingShipping({ onChange }) {
  const [onlyDepositedFunds, setOnlyDepositedFunds] = useState(false);
  const [dontSharePaymentCards, setDontSharePaymentCards] = useState(false);
  const [sharedAddressIds, setSharedAddressIds] = useState([]);

  const addressOpts = useMemo(
    () =>
      ADDRESSES.map((address) => ({ value: address.id, label: address.label })),
    [],
  );

  const handleDepositedFundsChange = (value) => {
    setOnlyDepositedFunds(value);
    onChange?.({
      onlyDepositedFunds: value,
      dontSharePaymentCards,
      sharedAddressIds,
    });
  };

  const handlePaymentCardsChange = (value) => {
    setDontSharePaymentCards(value);
    onChange?.({
      onlyDepositedFunds,
      dontSharePaymentCards: value,
      sharedAddressIds,
    });
  };

  const handleAddressesChange = (value) => {
    setSharedAddressIds(value);
    onChange?.({
      onlyDepositedFunds,
      dontSharePaymentCards,
      sharedAddressIds: value,
    });
  };

  return (
    <section className="flex flex-row gap-4 w-full">
      <SectionDetails
        title={"Billing & Shipping"}
        description={"Set up how your team pays and where gifts ship."}
      />
    </section>
    // <Section title="Billing & Shipping">
    //   <Subsection title="Billing">
    //     <div style={{ marginBottom: 12 }}>
    //       <Alert tone="warn">Please contact us to activate credit card usage.</Alert>
    //     </div>

    //     <FieldRow label="Account Funds" htmlFor="onlyFunds" help="If enabled, users will not be prompted for a credit card at checkout.">
    //       <Toggle
    //         id="onlyFunds"
    //         checked={onlyDepositedFunds}
    //         onChange={handleDepositedFundsChange}
    //         label="Only allow checkout with deposited funds"
    //       />
    //     </FieldRow>

    //     <FieldRow label="Payment Cards" htmlFor="noShareCards" help="If checked, users may only use their own credit or debit cards.">
    //       <Toggle
    //         id="noShareCards"
    //         checked={dontSharePaymentCards}
    //         onChange={handlePaymentCardsChange}
    //         label="Do not share payment cards amongst team"
    //       />
    //     </FieldRow>
    //   </Subsection>

    //   <Subsection title="Shipping">
    //     <FieldRow label="Shipping Addresses" htmlFor="sharedAddresses" help="Leave blank to not share any addresses">
    //       <Select id="sharedAddresses" multiple value={sharedAddressIds} onChange={handleAddressesChange} options={addressOpts} />
    //     </FieldRow>
    //   </Subsection>
    // </Section>
  );
}
