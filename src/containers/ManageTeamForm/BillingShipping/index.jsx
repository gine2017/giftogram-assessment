import { useState, useMemo } from "react";

import SectionDetails from "@/components/SectionDetails";
import { FieldGroup } from "@/components/ui/field";
import FormSelect from "@/components/FormSelect";
import ToggableCard from "@/components/ToggableCard";
import Status from "../../../components/Status";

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
    <section className="flex flex-col gap-8 md:flex-row md:gap-16 w-full p-2">
      <div className="md:w-1/3">
        <SectionDetails
          title={"Billing & Shipping"}
          description={"Set up how your team pays and where gifts ship."}
        >
          <Status
            variant="warning"
            title={"Please contact us to activate credit card usage."}
          />
        </SectionDetails>
      </div>
      <div className="md:w-2/3 min-w-0">
        <FieldGroup className={"flex flex-col gap-6 "}>
          <FormSelect
            options={addressOpts}
            placeholder="Select an address"
            label={"Shipping Address"}
            onChange={handleAddressesChange}
            defaultValues={sharedAddressIds}
            descripton="Leave blank to not share any addresses."
            name={"select-address"}
          />
          <ToggableCard
            title={"Only allow checkout with deposited funds"}
            description={
              "If enabled, users will not be prompted for a credit card at checkout."
            }
            onSwitch={(checked) => {
              handleDepositedFundsChange(checked);
            }}
            id={"allow-deposited-funds"}
          />
          <ToggableCard
            title={"Do not share payment cards amongst team"}
            description={
              "If checked, users may only use their own credit or debit cards."
            }
            onSwitch={(checked) => {
              handlePaymentCardsChange(checked);
            }}
            id={"reject-shared-payment-cards"}
          />
        </FieldGroup>
      </div>
    </section>
  );
}
