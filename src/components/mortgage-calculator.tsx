"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Calculator, Percent, PiggyBank } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";

const formSchema = z.object({
  price: z.coerce.number().min(1, "Price must be greater than 0"),
  downPayment: z.coerce.number().min(0, "Down payment cannot be negative"),
  interestRate: z.coerce.number().min(0.1, "Interest rate must be positive").max(25, "Interest rate seems too high"),
  term: z.coerce.number().min(1, "Term must be at least 1 year").max(40, "Term cannot exceed 40 years"),
}).refine(data => data.price > data.downPayment, {
  message: "Down payment cannot exceed property price.",
  path: ["downPayment"],
});

type FormValues = z.infer<typeof formSchema>;

export function MortgageCalculator() {
  const [monthlyPayment, setMonthlyPayment] = useState<number | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      price: 350000,
      downPayment: 70000,
      interestRate: 6.5,
      term: 30,
    },
  });

  function onSubmit(values: FormValues) {
    const principal = values.price - values.downPayment;
    const monthlyInterestRate = values.interestRate / 100 / 12;
    const numberOfPayments = values.term * 12;

    if (monthlyInterestRate === 0) {
      setMonthlyPayment(principal / numberOfPayments);
      return;
    }

    const payment =
      principal *
      (monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfPayments)) /
      (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1);

    setMonthlyPayment(payment);
  }

  return (
    <Card className="shadow-md">
      <CardHeader>
        <CardTitle className="font-headline text-2xl flex items-center gap-2">
          <Calculator className="h-6 w-6" />
          Mortgage Calculator
        </CardTitle>
        <CardDescription>
          Estimate your monthly mortgage payment.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="price"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Property Price ($)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 350000" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="downPayment"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Down Payment ($)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 70000" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="interestRate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Interest Rate (%)</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.01" placeholder="e.g., 6.5" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="term"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Loan Term (Years)</FormLabel>
                   <FormControl>
                    <Slider
                      min={1}
                      max={40}
                      step={1}
                      onValueChange={(value) => field.onChange(value[0])}
                      value={[field.value]}
                    />
                  </FormControl>
                  <div className="text-right text-sm text-muted-foreground">{field.value} years</div>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter className="flex-col items-stretch gap-4">
            <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
              Calculate
            </Button>
            {monthlyPayment !== null && (
              <div className="text-center bg-secondary p-4 rounded-md">
                <p className="text-muted-foreground">Estimated Monthly Payment</p>
                <p className="text-3xl font-bold text-foreground">
                  ${monthlyPayment.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
              </div>
            )}
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
