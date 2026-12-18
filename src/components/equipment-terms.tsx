export function EquipmentTerms({ warrantyHref }: { warrantyHref?: string }) {
  return (
    <ul className="equipment-terms" aria-label="Condição e garantia">
      <li>Recondicionado</li>
      <li>
        {warrantyHref ? (
          <a href={warrantyHref}>6 meses de garantia</a>
        ) : (
          "6 meses de garantia"
        )}
      </li>
    </ul>
  );
}
