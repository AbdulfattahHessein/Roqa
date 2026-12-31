"use client";

import * as React from "react";
import { Button, type ButtonProps } from "@/components/ui/button";

/**
 * A submit button that asks before it fires.
 *
 * Hiding or deleting a product is a server action with no undo, and in the admin
 * both sit one thumb-width from the buttons she actually presses on a phone.
 * A mis-tap would take a product off the shelf (or delete it for good) with
 * nothing between the tap and the result.
 */
export function ConfirmSubmitButton({
  confirmMessage,
  ...props
}: ButtonProps & { confirmMessage: string }) {
  return (
    <Button
      {...props}
      type="submit"
      onClick={(event) => {
        if (!window.confirm(confirmMessage)) event.preventDefault();
      }}
    />
  );
}
